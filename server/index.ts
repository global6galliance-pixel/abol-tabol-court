import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production' || process.argv.includes('--production');
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

app.disable('x-powered-by');
app.use(express.json({ limit: '12kb' }));

const SPEAKERS = ['judge', 'announcer', 'bailiff', 'defendant'] as const;
type Speaker = (typeof SPEAKERS)[number];
const voiceEnv: Record<Speaker, string> = {
  judge: 'ELEVENLABS_VOICE_ID_JUDGE',
  announcer: 'ELEVENLABS_VOICE_ID_ANNOUNCER',
  bailiff: 'ELEVENLABS_VOICE_ID_BAILIFF',
  defendant: 'ELEVENLABS_VOICE_ID_DEFENDANT',
};
const requestWindows = new Map<string, number[]>();
const audioCache = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 80;
const MAX_TEXT_LENGTH = 1800;
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

function getVoiceId(speaker: Speaker): string | undefined {
  const key = voiceEnv[speaker];
  const value = process.env[key]?.trim();
  return value && !value.startsWith('YOUR_') ? value : undefined;
}

function getApiKey(speaker: Speaker): string | undefined {
  const envKey =
    speaker === 'announcer'
      ? 'ELEVENLABS_API_KEY_ANNOUNCER'
      : 'ELEVENLABS_API_KEY_MAIN';

  const value = process.env[envKey]?.trim();

  // Backward compatibility with the previous single-key setup.
  const fallback = process.env.ELEVENLABS_API_KEY?.trim();

  return value || fallback || undefined;
}

function getClientKey(req: express.Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function rateLimitAllows(key: string): boolean {
  const now = Date.now();
  const recent = (requestWindows.get(key) || []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestWindows.set(key, recent);
    return false;
  }
  recent.push(now);
  requestWindows.set(key, recent);
  return true;
}

app.get('/api/tts/status', (_req, res) => {
  const configured = SPEAKERS.filter(
    (speaker) => Boolean(getVoiceId(speaker)) && Boolean(getApiKey(speaker))
  );

  res.json({
    provider: 'elevenlabs',
    configured: configured.length === 4,
    configuredSpeakers: configured,
    missingSpeakers: SPEAKERS.filter(
      (speaker) => !configured.includes(speaker)
    ),
    model: process.env.ELEVENLABS_MODEL_ID || 'eleven_v3',
  });
});

app.post('/api/tts', async (req, res) => {

  const speaker = req.body?.speaker as Speaker;
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  if (!SPEAKERS.includes(speaker)) {
    res.status(400).json({ error: 'Unknown character speaker.' });
    return;
  }
  if (!text || text.length > MAX_TEXT_LENGTH) {
    res.status(400).json({ error: `Dialogue must contain 1–${MAX_TEXT_LENGTH} characters.` });
    return;
  }
  if (!rateLimitAllows(getClientKey(req))) {
    res.status(429).json({ error: 'Too many speech requests. Please wait a moment.' });
    return;
  }

  const voiceId = getVoiceId(speaker);
  if (!voiceId) {
    res.status(503).json({ error: `No ElevenLabs voice ID is configured for ${speaker}.` });
    return;
  }
  const apiKey = getApiKey(speaker);

if (!apiKey) {
  res.status(503).json({
    error: `ElevenLabs API key is not configured for ${speaker}.`,
  });
  return;
}

  const modelId = process.env.ELEVENLABS_MODEL_ID || 'eleven_v3';
  const cacheKey = `${speaker}:${modelId}:${text}`;
  const cached = audioCache.get(cacheKey);
  if (cached) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.send(cached);
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);
  try {
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/stream?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: modelId,
          language_code: 'bn',
          voice_settings: {
            stability: Number(process.env.ELEVENLABS_STABILITY || 0.55),
            similarity_boost: Number(process.env.ELEVENLABS_SIMILARITY_BOOST || 0.85),
            style: Number(process.env.ELEVENLABS_STYLE || 0.35),
            use_speaker_boost: true,
          },
        }),
        signal: controller.signal,
      }
    );

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => '');
      console.error('ElevenLabs TTS request failed:', upstream.status, detail.slice(0, 500));
      res.status(upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status)
        .json({ error: 'ElevenLabs could not generate this line. Check the API key, voice access and model settings.' });
      return;
    }

    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (!bytes.length) {
      res.status(502).json({ error: 'ElevenLabs returned an empty audio response.' });
      return;
    }
    audioCache.set(cacheKey, bytes);
    if (audioCache.size > MAX_CACHE_ENTRIES) {
      const oldestKey = audioCache.keys().next().value;
      if (oldestKey) audioCache.delete(oldestKey);
    }
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.send(bytes);
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    res.status(aborted ? 504 : 502).json({
      error: aborted ? 'Speech generation timed out.' : 'Unable to reach ElevenLabs. Check the server connection.',
    });
  } finally {
    clearTimeout(timeout);
  }
});

if (isProduction) {
  const distPath = path.join(projectRoot, 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html')));
} else {
  const vite = await createViteServer({
    configFile: path.join(projectRoot, 'vite.config.ts'),
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares as unknown as express.RequestHandler);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Abol Tabol Court running on http://localhost:${PORT}`);
});

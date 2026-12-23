import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AudioLike,
  CharacterVoiceEngine,
  SpeechSynthesisLike,
  UtteranceLike,
} from './voiceEngine';

function createMockAudio(overrides: Partial<AudioLike> = {}): AudioLike & {
  paused: boolean;
  triggerPlaying: () => void;
  triggerEnded: () => void;
  triggerError: () => void;
} {
  const audio: AudioLike & {
    paused: boolean;
    triggerPlaying: () => void;
    triggerEnded: () => void;
    triggerError: () => void;
  } = {
    volume: 1,
    preload: 'none',
    currentTime: 0,
    paused: false,
    onplaying: null,
    onended: null,
    onerror: null,
    async play() {
      audio.paused = false;
      audio.onplaying?.();
    },
    pause() {
      audio.paused = true;
    },
    triggerPlaying() {
      audio.onplaying?.();
    },
    triggerEnded() {
      audio.onended?.();
    },
    triggerError() {
      audio.onerror?.();
    },
    ...overrides,
  };
  return audio;
}

function createMockSpeechEnv(options: {
  voices?: { lang: string; name: string }[];
  autoStart?: boolean;
}) {
  let lastUtterance: UtteranceLike | null = null;
  let cancelCount = 0;

  const synth: SpeechSynthesisLike = {
    speaking: false,
    pending: false,
    getVoices() {
      return (options.voices ?? [
        { lang: 'bn-IN', name: 'Bengali India' },
      ]) as unknown as SpeechSynthesisVoice[];
    },
    speak() {
      if (options.autoStart !== false) {
        synth.speaking = true;
        lastUtterance?.onstart?.();
      }
    },
    cancel() {
      cancelCount += 1;
      synth.speaking = false;
      synth.pending = false;
    },
  };

  const createUtterance = (_text: string): UtteranceLike => {
    const u: UtteranceLike = {
      voice: null,
      lang: '',
      pitch: 1,
      rate: 1,
      volume: 1,
      onstart: null,
      onend: null,
      onerror: null,
    };
    lastUtterance = u;
    return u;
  };

  return {
    synth,
    createUtterance,
    getLastUtterance: () => lastUtterance,
    getCancelCount: () => cancelCount,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

test('local-recording plays past fallbackDurationMs without premature cutoff and finishes strictly on audio.ended', async () => {
  const mockAudio = createMockAudio();
  const engine = new CharacterVoiceEngine({
    initialRecordings: { 'judge/long_line': '/audio/judge/long_line.mp3' },
    createAudio: () => mockAudio,
    getSpeechSynthesis: () => null,
    loadTimeoutMs: 50,
  });

  let startedMode = '';
  let completedCount = 0;

  await engine.playDialogueLine({
    speaker: 'judge',
    text: 'Order! দীর্ঘ বক্তব্য চলছে!',
    voiceAssetId: 'judge/long_line',
    effectiveVolume: 0.9,
    fallbackDurationMs: 60, // Short fallback; real recording must NOT be cut off here
    onStart: (mode) => {
      startedMode = mode;
    },
    onComplete: () => {
      completedCount += 1;
    },
  });

  assert.equal(startedMode, 'local-recording');
  assert.equal(completedCount, 0);

  // Wait well beyond fallbackDurationMs (60ms) — playback must still be active
  await sleep(130);
  assert.equal(completedCount, 0);
  assert.equal(mockAudio.paused, false);

  // Now real audio ends
  mockAudio.triggerEnded();
  assert.equal(completedCount, 1);
  engine.stop();
});

test('audio play error falls back to silent captions without skipping the line', async () => {
  const failingAudio = createMockAudio({
    async play() {
      throw new Error('404 Not Found');
    },
  });

  const engine = new CharacterVoiceEngine({
    initialRecordings: { 'announcer/broken': '/audio/announcer/broken.mp3' },
    createAudio: () => failingAudio,
    getSpeechSynthesis: () => null,
  });

  const modes: string[] = [];
  let completed = 0;

  await engine.playDialogueLine({
    speaker: 'announcer',
    text: 'শুনুন সবাই!',
    voiceAssetId: 'announcer/broken',
    effectiveVolume: 0.8,
    fallbackDurationMs: 80,
    onStart: (m) => modes.push(m),
    onComplete: () => {
      completed += 1;
    },
  });

  assert.deepEqual(modes, ['silent-visual']);
  assert.equal(completed, 0);

  await sleep(140);
  assert.equal(completed, 0, 'silent fallback clamps safely >= 400ms');

  await sleep(320);
  assert.equal(completed, 1);
  engine.stop();
});

test('missing audio recording remains caption-only even when browser speech synthesis is available', async () => {
  const speech = createMockSpeechEnv({ autoStart: true });
  const engine = new CharacterVoiceEngine({
    initialRecordings: {}, // No recording registered
    getSpeechSynthesis: () => speech.synth,
    createUtterance: speech.createUtterance,
  });

  const startedModes: string[] = [];
  let completed = 0;

  await engine.playDialogueLine({
    speaker: 'bailiff',
    text: 'হুজুর, এটা কী হলো!',
    voiceAssetId: 'bailiff/missing_1',
    effectiveVolume: 0.8,
    fallbackDurationMs: 600,
    onStart: (m) => startedModes.push(m),
    onComplete: () => {
      completed += 1;
    },
  });

  assert.deepEqual(startedModes, ['silent-visual']);
  assert.equal(completed, 0);
  assert.equal(speech.getLastUtterance(), null, 'Strict mode must not invoke browser TTS');

  await sleep(200);
  assert.equal(completed, 0);
  await sleep(450);
  assert.equal(completed, 1);
  engine.stop();
});

test('missing recordings never start browser speech synthesis and use silent caption pacing', async () => {
  const speech = createMockSpeechEnv({ autoStart: false });
  const engine = new CharacterVoiceEngine({
    initialRecordings: {},
    getSpeechSynthesis: () => speech.synth,
    createUtterance: speech.createUtterance,
    ttsStartWatchdogMs: 40,
  });

  const startedModes: string[] = [];
  let completed = 0;

  await engine.playDialogueLine({
    speaker: 'defendant',
    text: 'Your Honour, আমি নির্দোষ!',
    voiceAssetId: 'defendant/no_tts',
    effectiveVolume: 0.8,
    fallbackDurationMs: 500,
    onStart: (m) => startedModes.push(m),
    onComplete: () => {
      completed += 1;
    },
  });

  await sleep(70);
  assert.deepEqual(startedModes, ['silent-visual']);
  assert.equal(speech.getLastUtterance(), null);
  assert.equal(completed, 0, 'Caption pacing should still be active');

  await sleep(550);
  assert.equal(completed, 1);
  engine.stop();
});

test('muting a caption-only dynamic line preserves silent pacing and still invokes onComplete', async () => {
  const speech = createMockSpeechEnv({ autoStart: true });
  const engine = new CharacterVoiceEngine({
    initialRecordings: {},
    getSpeechSynthesis: () => speech.synth,
    createUtterance: speech.createUtterance,
  });

  let completed = 0;
  await engine.playDialogueLine({
    speaker: 'judge',
    text: 'Silence in court! চুপ করুন!',
    voiceAssetId: 'judge/mute_test',
    effectiveVolume: 0.8,
    fallbackDurationMs: 120,
    onComplete: () => {
      completed += 1;
    },
  });

  // User mutes mid-speech
  engine.updateActivePlayback({
    effectiveVolume: 0,
    voiceEnabled: true,
    muted: true,
  });

  assert.equal(speech.synth.speaking, false);
  assert.equal(completed, 0);

  // Silent pacing finishes smoothly (clamped min 900ms for mid-line transition)
  await sleep(980);
  assert.equal(completed, 1);
  engine.stop();
});

test('local-recording live mute/unmute updates Audio.volume without losing ended completion', async () => {
  const mockAudio = createMockAudio();
  const engine = new CharacterVoiceEngine({
    initialRecordings: { 'judge/live': '/audio/judge/live.mp3' },
    createAudio: () => mockAudio,
    getSpeechSynthesis: () => null,
  });

  let completed = 0;
  await engine.playDialogueLine({
    speaker: 'judge',
    text: 'Order!',
    voiceAssetId: 'judge/live',
    effectiveVolume: 0.8,
    fallbackDurationMs: 1000,
    onComplete: () => {
      completed += 1;
    },
  });

  assert.equal(mockAudio.volume, 0.8);

  engine.updateActivePlayback({
    effectiveVolume: 0,
    voiceEnabled: true,
    muted: true,
  });
  assert.equal(mockAudio.volume, 0);

  engine.updateActivePlayback({
    effectiveVolume: 0.5,
    voiceEnabled: true,
    muted: false,
  });
  assert.equal(mockAudio.volume, 0.5);

  mockAudio.triggerEnded();
  assert.equal(completed, 1);
});

test('stopping or starting a new line invalidates previous audio callbacks so stale ended never advances new line', async () => {
  const audios: ReturnType<typeof createMockAudio>[] = [];
  const engine = new CharacterVoiceEngine({
    initialRecordings: {
      'line/1': '/audio/1.mp3',
      'line/2': '/audio/2.mp3',
    },
    createAudio: () => {
      const a = createMockAudio();
      audios.push(a);
      return a;
    },
    getSpeechSynthesis: () => null,
  });

  let line1Completed = 0;
  let line2Completed = 0;

  await engine.playDialogueLine({
    speaker: 'announcer',
    text: 'Line 1',
    voiceAssetId: 'line/1',
    effectiveVolume: 0.9,
    fallbackDurationMs: 1000,
    onComplete: () => {
      line1Completed += 1;
    },
  });

  await engine.playDialogueLine({
    speaker: 'judge',
    text: 'Line 2',
    voiceAssetId: 'line/2',
    effectiveVolume: 0.9,
    fallbackDurationMs: 1000,
    onComplete: () => {
      line2Completed += 1;
    },
  });

  assert.equal(audios.length, 2);
  assert.equal(audios[0].paused, true);

  // Simulate stale onended from audio #1
  audios[0].triggerEnded();
  assert.equal(line1Completed, 0);
  assert.equal(line2Completed, 0);

  // Only audio #2 ending advances line 2
  audios[1].triggerEnded();
  assert.equal(line1Completed, 0);
  assert.equal(line2Completed, 1);
});

test('canUsePrerecordedAudio false strictly blocks local recording even if asset id exists in manifest', async () => {
  let audioCreatedCount = 0;
  const engine = new CharacterVoiceEngine({
    initialRecordings: { 'judge/dynamic_line': '/audio/judge/dynamic_line.mp3' },
    createAudio: () => {
      audioCreatedCount += 1;
      return createMockAudio();
    },
    getSpeechSynthesis: () => null,
  });

  const startedModes: string[] = [];
  await engine.playDialogueLine({
    speaker: 'judge',
    text: 'Order! Dynamic text with 2 cups of cha!',
    voiceAssetId: 'judge/dynamic_line',
    canUsePrerecordedAudio: false,
    effectiveVolume: 0.9,
    fallbackDurationMs: 400,
    onStart: (mode) => startedModes.push(mode),
  });

  assert.equal(audioCreatedCount, 0, 'Must never invoke createAudio for dynamic text');
  assert.deepEqual(startedModes, ['silent-visual']);
  engine.stop();
});


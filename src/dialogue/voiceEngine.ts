import { CharacterId } from '../characters/characterTypes';

export interface CharacterVoiceProfile {
  pitch: number;
  rate: number;
  volumeMultiplier: number;
}

export const CHARACTER_VOICE_PROFILES: Record<CharacterId, CharacterVoiceProfile> = {
  judge: {
    pitch: 0.78,
    rate: 0.9,
    volumeMultiplier: 1.0,
  },
  announcer: {
    pitch: 1.12,
    rate: 1.08,
    volumeMultiplier: 0.96,
  },
  bailiff: {
    pitch: 0.96,
    rate: 0.94,
    volumeMultiplier: 0.88,
  },
  defendant: {
    pitch: 1.08,
    rate: 1.02,
    volumeMultiplier: 0.92,
  },
};

export type VoicePlaybackMode =
  | 'local-recording'
  | 'elevenlabs-tts'
  | 'speech-bengali'
  | 'speech-english-fallback'
  | 'silent-visual';

export interface VoicePlaybackRequest {
  speaker: CharacterId;
  text: string;
  voiceAssetId: string;
  voiceAssetPath?: string;
  canUsePrerecordedAudio?: boolean;
  effectiveVolume: number;
  fallbackDurationMs: number;
  onStart?: (mode: VoicePlaybackMode) => void;
  onComplete?: () => void;
}

export interface AudioLike {
  volume: number;
  preload: string;
  currentTime: number;
  onplaying: ((...args: never[]) => unknown) | null;
  onended: ((...args: never[]) => unknown) | null;
  onerror: ((...args: never[]) => unknown) | null;
  play: () => Promise<void>;
  pause: () => void;
}

export interface UtteranceLike {
  voice: SpeechSynthesisVoice | null;
  lang: string;
  pitch: number;
  rate: number;
  volume: number;
  onstart: ((...args: never[]) => unknown) | null;
  onend: ((...args: never[]) => unknown) | null;
  onerror: ((...args: never[]) => unknown) | null;
}

export interface SpeechSynthesisLike {
  speaking: boolean;
  pending: boolean;
  getVoices: () => SpeechSynthesisVoice[];
  speak: (utterance: SpeechSynthesisUtterance) => void;
  cancel: () => void;
}

export interface VoiceEngineDeps {
  createAudio?: (url: string) => AudioLike;
  getSpeechSynthesis?: () => SpeechSynthesisLike | null;
  createUtterance?: (text: string) => UtteranceLike;
  initialRecordings?: Record<string, string>;
  loadTimeoutMs?: number;
  ttsStartWatchdogMs?: number;
}

interface VoiceManifest {
  recordings?: Record<string, string>;
}

interface ActiveSessionState {
  nonce: number;
  mode: VoicePlaybackMode;
  startedAtMs: number;
  fallbackDurationMs: number;
  profile: CharacterVoiceProfile;
  startedCallbackFired: boolean;
  completed: boolean;
  onStart?: (mode: VoicePlaybackMode) => void;
  onComplete?: () => void;
}

const DEFAULT_AUDIO_LOAD_TIMEOUT_MS = 8000;
const DEFAULT_TTS_START_WATCHDOG_MS = 1200;
const TTS_STALL_POLL_INTERVAL_MS = 500;
const TTS_POST_SILENT_GRACE_MS = 1500;

function extractEnglishSegmentsForFallback(text: string): string {
  const matches = text.match(/[A-Za-z0-9][A-Za-z0-9\s,'’!?.:-]*/g);
  return matches ? matches.join(' ').replace(/\s+/g, ' ').trim() : '';
}

export class CharacterVoiceEngine {
  private currentAudio: AudioLike | null = null;
  private currentObjectUrl: string | null = null;
  private currentUtterance: UtteranceLike | null = null;
  private loadTimer: ReturnType<typeof setTimeout> | null = null;
  private silentTimer: ReturnType<typeof setTimeout> | null = null;
  private ttsStartTimer: ReturnType<typeof setTimeout> | null = null;
  private ttsPollTimer: ReturnType<typeof setInterval> | null = null;
  private playbackNonce = 0;
  private activeSession: ActiveSessionState | null = null;
  private manifestLoaded = false;
  private manifestLoadingPromise: Promise<void> | null = null;
  private localRecordings: Record<string, string> = {};
  private readonly deps: VoiceEngineDeps;

  constructor(deps: VoiceEngineDeps = {}) {
    this.deps = deps;
    if (deps.initialRecordings) {
      this.localRecordings = { ...deps.initialRecordings };
      this.manifestLoaded = true;
    }
  }

  private getSpeechSynthesisApi(): SpeechSynthesisLike | null {
    if (this.deps.getSpeechSynthesis) {
      return this.deps.getSpeechSynthesis();
    }
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof window.speechSynthesis?.speak !== 'function'
    ) {
      return null;
    }
    return window.speechSynthesis;
  }

  private createAudioElement(url: string): AudioLike | null {
    if (this.deps.createAudio) {
      return this.deps.createAudio(url);
    }
    if (typeof Audio === 'undefined') return null;
    return new Audio(url);
  }

  private createUtteranceInstance(text: string): UtteranceLike | null {
    if (this.deps.createUtterance) {
      return this.deps.createUtterance(text);
    }
    if (typeof SpeechSynthesisUtterance === 'undefined') return null;
    return new SpeechSynthesisUtterance(text);
  }

  public async preloadManifest(): Promise<void> {
    if (this.manifestLoaded || typeof window === 'undefined') return;
    if (this.manifestLoadingPromise) return this.manifestLoadingPromise;

    this.manifestLoadingPromise = fetch('/audio/manifest.json')
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as VoiceManifest;
        if (data && data.recordings && typeof data.recordings === 'object') {
          this.localRecordings = { ...data.recordings };
        }
      })
      .catch(() => {
        // Offline or missing manifest — fall back cleanly
      })
      .finally(() => {
        this.manifestLoaded = true;
      });

    return this.manifestLoadingPromise;
  }

  public hasLocalRecording(voiceAssetId: string): boolean {
    return Boolean(this.localRecordings[voiceAssetId]);
  }

  public getAvailableVoices(): SpeechSynthesisVoice[] {
    const synth = this.getSpeechSynthesisApi();
    if (!synth || typeof synth.getVoices !== 'function') {
      return [];
    }
    try {
      return synth.getVoices();
    } catch {
      return [];
    }
  }

  public getBengaliVoice(): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    return (
      voices.find((v) => v.lang.toLowerCase() === 'bn-in') ??
      voices.find((v) => v.lang.toLowerCase() === 'bn-bd') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('bn')) ??
      null
    );
  }

  public getEnglishFallbackVoice(): SpeechSynthesisVoice | null {
    const voices = this.getAvailableVoices();
    return (
      voices.find((v) => v.lang.toLowerCase() === 'en-in') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ??
      voices[0] ??
      null
    );
  }

  public hasBengaliSpeechSupport(): boolean {
    return Boolean(this.getBengaliVoice());
  }

  private clearAllTimers(): void {
    if (this.loadTimer !== null) {
      clearTimeout(this.loadTimer);
      this.loadTimer = null;
    }
    if (this.silentTimer !== null) {
      clearTimeout(this.silentTimer);
      this.silentTimer = null;
    }
    if (this.ttsStartTimer !== null) {
      clearTimeout(this.ttsStartTimer);
      this.ttsStartTimer = null;
    }
    if (this.ttsPollTimer !== null) {
      clearInterval(this.ttsPollTimer);
      this.ttsPollTimer = null;
    }
  }

  private releaseAudioElement(): void {
    if (!this.currentAudio) return;
    const audio = this.currentAudio;
    this.currentAudio = null;
    try {
      audio.onplaying = null;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
    } catch {
      // Ignore media cleanup errors
    }
    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
    }
  }

  private releaseUtterance(): void {
    if (this.currentUtterance) {
      try {
        this.currentUtterance.onstart = null;
        this.currentUtterance.onend = null;
        this.currentUtterance.onerror = null;
      } catch {
        // Ignore utterance listener cleanup errors
      }
      this.currentUtterance = null;
    }
    const synth = this.getSpeechSynthesisApi();
    if (synth) {
      try {
        synth.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }
  }

  public stop(expectedNonce?: number): void {
    if (expectedNonce !== undefined && expectedNonce !== this.playbackNonce) {
      return;
    }
    this.playbackNonce += 1;
    this.activeSession = null;
    this.clearAllTimers();
    this.releaseAudioElement();
    this.releaseUtterance();
  }

  private notifySessionStart(
    session: ActiveSessionState,
    mode: VoicePlaybackMode
  ): void {
    if (session.completed || this.playbackNonce !== session.nonce) return;
    session.mode = mode;
    if (!session.startedCallbackFired) {
      session.startedCallbackFired = true;
      session.startedAtMs = Date.now();
      session.onStart?.(mode);
    }
  }

  private finishSession(session: ActiveSessionState): void {
    if (session.completed || this.playbackNonce !== session.nonce) return;
    session.completed = true;
    this.activeSession = null;
    this.clearAllTimers();
    this.releaseAudioElement();
    if (this.currentUtterance) {
      this.currentUtterance.onstart = null;
      this.currentUtterance.onend = null;
      this.currentUtterance.onerror = null;
      this.currentUtterance = null;
    }
    session.onComplete?.();
  }

  private startSilentVisualPresentation(
    session: ActiveSessionState,
    durationMs: number
  ): VoicePlaybackMode {
    if (session.completed || this.playbackNonce !== session.nonce) {
      return 'silent-visual';
    }
    this.clearAllTimers();
    this.releaseAudioElement();
    this.releaseUtterance();

    this.notifySessionStart(session, 'silent-visual');
    const clampedMs = Math.max(400, durationMs);
    this.silentTimer = setTimeout(() => {
      this.finishSession(session);
    }, clampedMs);
    return 'silent-visual';
  }

  /**
   * Adjusts active playback volume or transitions cleanly to silent caption pacing
   * when the user toggles Mute/Voice Off or drags sliders mid-line, without restarting or freezing.
   */
  public updateActivePlayback(params: {
    effectiveVolume: number;
    voiceEnabled: boolean;
    muted: boolean;
  }): void {
    const session = this.activeSession;
    if (!session || session.completed || this.playbackNonce !== session.nonce) {
      return;
    }

    const { effectiveVolume, voiceEnabled, muted } = params;
    const scaledVolume = Math.max(
      0,
      Math.min(1, effectiveVolume * session.profile.volumeMultiplier)
    );

    if (this.currentAudio && (session.mode === 'local-recording' || session.mode === 'elevenlabs-tts')) {
      if (!voiceEnabled) {
        const elapsed = Date.now() - session.startedAtMs;
        const minRemaining = Math.min(900, session.fallbackDurationMs);
        const remaining = Math.max(minRemaining, session.fallbackDurationMs - elapsed);
        this.startSilentVisualPresentation(session, remaining);
        return;
      }
      this.currentAudio.volume = muted ? 0 : scaledVolume;
      return;
    }

    if (
      (session.mode === 'speech-bengali' ||
        session.mode === 'speech-english-fallback') &&
      (!voiceEnabled || muted || effectiveVolume <= 0.01)
    ) {
      const elapsed = Date.now() - session.startedAtMs;
      const minRemaining = Math.min(900, session.fallbackDurationMs);
      const remaining = Math.max(minRemaining, session.fallbackDurationMs - elapsed);
      this.startSilentVisualPresentation(session, remaining);
    }
  }

  public async playDialogueLine(
    request: VoicePlaybackRequest
  ): Promise<{ nonce: number; mode: VoicePlaybackMode }> {
    this.stop();
    const myNonce = this.playbackNonce;
    const profile = CHARACTER_VOICE_PROFILES[request.speaker];

    const session: ActiveSessionState = {
      nonce: myNonce,
      mode: 'silent-visual',
      startedAtMs: Date.now(),
      fallbackDurationMs: request.fallbackDurationMs,
      profile,
      startedCallbackFired: false,
      completed: false,
      onStart: request.onStart,
      onComplete: request.onComplete,
    };
    this.activeSession = session;

    if (request.effectiveVolume <= 0.01) {
      const mode = this.startSilentVisualPresentation(
        session,
        request.fallbackDurationMs
      );
      return { nonce: myNonce, mode };
    }

    await this.preloadManifest();
    if (this.playbackNonce !== myNonce || session.completed) {
      return { nonce: myNonce, mode: 'silent-visual' };
    }

    const volume = Math.max(
      0,
      Math.min(1, request.effectiveVolume * profile.volumeMultiplier)
    );

    const allowPrerecorded = request.canUsePrerecordedAudio !== false;
    const localUrl = allowPrerecorded
      ? this.localRecordings[request.voiceAssetId]
      : undefined;
    if (localUrl) {
      const mode = await this.playLocalAudioRecording(
        localUrl,
        request,
        profile,
        volume,
        session
      );
      return { nonce: myNonce, mode };
    }

    // Dynamic or unrecorded dialogue uses the configured character's ElevenLabs
    // voice through our server proxy. The API key never reaches the browser.
    const onlineMode = await this.playElevenLabsTTS(
      request,
      volume,
      session
    );
    return { nonce: myNonce, mode: onlineMode };
  }

  private async playElevenLabsTTS(
    request: VoicePlaybackRequest,
    volume: number,
    session: ActiveSessionState
  ): Promise<VoicePlaybackMode> {
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
    }

    const controller = new AbortController();
    const requestTimeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ speaker: request.speaker, text: request.text }),
        signal: controller.signal,
      });
      window.clearTimeout(requestTimeout);

      if (!response.ok) {
        return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
      }
      const audioBlob = await response.blob();
      if (!audioBlob.size || session.completed || this.playbackNonce !== session.nonce) {
        return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
      }

      const objectUrl = URL.createObjectURL(audioBlob);
      const audio = this.createAudioElement(objectUrl);
      if (!audio) {
        URL.revokeObjectURL(objectUrl);
        return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
      }

      this.currentObjectUrl = objectUrl;
      this.currentAudio = audio;
      audio.preload = 'auto';
      audio.volume = volume;
      let settled = false;
      const fallback = () => {
        if (settled || session.completed || this.playbackNonce !== session.nonce) return;
        settled = true;
        this.startSilentVisualPresentation(session, request.fallbackDurationMs);
      };
      const markPlaying = () => {
        if (settled || session.completed || this.playbackNonce !== session.nonce) return;
        this.notifySessionStart(session, 'elevenlabs-tts');
      };
      audio.onplaying = markPlaying;
      audio.onended = () => {
        if (settled || session.completed || this.playbackNonce !== session.nonce) return;
        settled = true;
        this.finishSession(session);
      };
      audio.onerror = fallback;
      this.loadTimer = setTimeout(fallback, 12000);
      await audio.play();
      if (session.completed || this.playbackNonce !== session.nonce) return 'silent-visual';
      markPlaying();
      if (this.loadTimer !== null) {
        window.clearTimeout(this.loadTimer);
        this.loadTimer = null;
      }
      return 'elevenlabs-tts';
    } catch {
      window.clearTimeout(requestTimeout);
      return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
    }
  }

  private async playLocalAudioRecording(
    localUrl: string,
    request: VoicePlaybackRequest,
    profile: CharacterVoiceProfile,
    volume: number,
    session: ActiveSessionState
  ): Promise<VoicePlaybackMode> {
    const audio = this.createAudioElement(localUrl);
    if (!audio) {
      return this.startSilentVisualPresentation(session, request.fallbackDurationMs);
    }

    this.currentAudio = audio;
    audio.preload = 'auto';
    audio.volume = volume;

    let playbackStarted = false;
    let settledOrFallenBack = false;

    const fallbackToSilent = () => {
      if (
        settledOrFallenBack ||
        session.completed ||
        this.playbackNonce !== session.nonce
      ) {
        return;
      }
      settledOrFallenBack = true;
      this.startSilentVisualPresentation(session, request.fallbackDurationMs);
    };

    const markPlaying = () => {
      if (
        settledOrFallenBack ||
        session.completed ||
        this.playbackNonce !== session.nonce
      ) {
        return;
      }
      playbackStarted = true;
      // Clear load-only stall timer once audio actually begins playing:
      // real recordings MUST finish strictly via the `ended` event.
      if (this.loadTimer !== null) {
        clearTimeout(this.loadTimer);
        this.loadTimer = null;
      }
      this.notifySessionStart(session, 'local-recording');
    };

    audio.onplaying = markPlaying;

    audio.onended = () => {
      if (
        settledOrFallenBack ||
        session.completed ||
        this.playbackNonce !== session.nonce
      ) {
        return;
      }
      settledOrFallenBack = true;
      this.finishSession(session);
    };

    audio.onerror = () => {
      fallbackToSilent();
    };

    const loadTimeoutMs =
      this.deps.loadTimeoutMs ?? DEFAULT_AUDIO_LOAD_TIMEOUT_MS;
    this.loadTimer = setTimeout(() => {
      if (!playbackStarted) {
        fallbackToSilent();
      }
    }, loadTimeoutMs);

    try {
      await audio.play();
      if (this.playbackNonce !== session.nonce || session.completed) {
        return 'silent-visual';
      }
      markPlaying();
      return 'local-recording';
    } catch {
      fallbackToSilent();
      return session.mode;
    }
  }

  private playWithSpeechSynthesis(
    request: VoicePlaybackRequest,
    profile: CharacterVoiceProfile,
    volume: number,
    session: ActiveSessionState
  ): VoicePlaybackMode {
    const synth = this.getSpeechSynthesisApi();
    if (!synth) {
      return this.startSilentVisualPresentation(
        session,
        request.fallbackDurationMs
      );
    }

    const bengaliVoice = this.getBengaliVoice();
    const englishVoice = this.getEnglishFallbackVoice();
    const spokenText = bengaliVoice
      ? request.text
      : extractEnglishSegmentsForFallback(request.text);

    if (!bengaliVoice && (!englishVoice || spokenText.length < 3)) {
      return this.startSilentVisualPresentation(
        session,
        request.fallbackDurationMs
      );
    }

    const utterance = this.createUtteranceInstance(spokenText);
    if (!utterance) {
      return this.startSilentVisualPresentation(
        session,
        request.fallbackDurationMs
      );
    }

    const mode: VoicePlaybackMode = bengaliVoice
      ? 'speech-bengali'
      : 'speech-english-fallback';

    try {
      const chosenVoice = bengaliVoice ?? englishVoice;
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = 'bn-IN';
      }
      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;
      utterance.volume = volume;

      this.currentUtterance = utterance;
      let ttsStarted = false;
      let silentGraceSinceMs: number | null = null;

      utterance.onstart = () => {
        if (session.completed || this.playbackNonce !== session.nonce) return;
        ttsStarted = true;
        if (this.ttsStartTimer !== null) {
          clearTimeout(this.ttsStartTimer);
          this.ttsStartTimer = null;
        }
        this.notifySessionStart(session, mode);
      };

      utterance.onend = () => {
        if (session.completed || this.playbackNonce !== session.nonce) return;
        this.finishSession(session);
      };

      utterance.onerror = () => {
        if (session.completed || this.playbackNonce !== session.nonce) return;
        if (!ttsStarted) {
          const elapsed = Date.now() - session.startedAtMs;
          const minRemaining = Math.min(900, request.fallbackDurationMs);
          const remaining = Math.max(minRemaining, request.fallbackDurationMs - elapsed);
          this.startSilentVisualPresentation(session, remaining);
        } else {
          this.finishSession(session);
        }
      };

      // Begin TTS and emit start immediately if browser marks speaking synchronously;
      // otherwise wait for utterance.onstart or fallback gracefully if browser lacks TTS backend.
      synth.speak(utterance as SpeechSynthesisUtterance);

      if (synth.speaking && !ttsStarted) {
        ttsStarted = true;
        this.notifySessionStart(session, mode);
      } else if (!ttsStarted) {
        // Optimistically show speaking visuals while awaiting TTS start up to watchdog
        this.notifySessionStart(session, mode);
      }

      const startWatchdogMs =
        this.deps.ttsStartWatchdogMs ?? DEFAULT_TTS_START_WATCHDOG_MS;
      this.ttsStartTimer = setTimeout(() => {
        if (session.completed || this.playbackNonce !== session.nonce) return;
        if (!ttsStarted && !synth.speaking && !synth.pending) {
          const elapsed = Date.now() - session.startedAtMs;
          const minRemaining = Math.min(900, request.fallbackDurationMs);
          const remaining = Math.max(minRemaining, request.fallbackDurationMs - elapsed);
          this.startSilentVisualPresentation(session, remaining);
        }
      }, startWatchdogMs);

      // Non-destructive stall guard: NEVER terminates while synth.speaking is true.
      // Only completes if TTS stops speaking without firing `onend` for >1.5s.
      this.ttsPollTimer = setInterval(() => {
        if (session.completed || this.playbackNonce !== session.nonce) return;
        if (!ttsStarted) return;
        if (synth.speaking || synth.pending) {
          silentGraceSinceMs = null;
          return;
        }
        const now = Date.now();
        if (silentGraceSinceMs === null) {
          silentGraceSinceMs = now;
        } else if (now - silentGraceSinceMs >= TTS_POST_SILENT_GRACE_MS) {
          this.finishSession(session);
        }
      }, TTS_STALL_POLL_INTERVAL_MS);

      return mode;
    } catch {
      return this.startSilentVisualPresentation(
        session,
        request.fallbackDurationMs
      );
    }
  }
}

export const voiceEngine = new CharacterVoiceEngine();

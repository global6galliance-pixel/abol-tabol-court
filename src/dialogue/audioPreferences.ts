export interface AudioPreferences {
  voiceEnabled: boolean;
  musicEnabled: boolean;
  muted: boolean;
  masterVolume: number;
  dialogueVolume: number;
}

export const AUDIO_PREFS_STORAGE_KEY = 'abol_tabol_audio_prefs_v1';

export const DEFAULT_AUDIO_PREFERENCES: AudioPreferences = {
  voiceEnabled: true,
  musicEnabled: true,
  muted: false,
  masterVolume: 0.85,
  dialogueVolume: 0.9,
};

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.8;
  return Math.max(0, Math.min(1, Number(value.toFixed(2))));
}

export function getEffectiveDialogueVolume(prefs: AudioPreferences): number {
  if (!prefs.voiceEnabled || prefs.muted) return 0;
  return clampVolume(prefs.masterVolume * prefs.dialogueVolume);
}

export function sanitizeAudioPreferences(
  raw: Partial<AudioPreferences> | null | undefined
): AudioPreferences {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_AUDIO_PREFERENCES };
  }
  return {
    voiceEnabled:
      typeof raw.voiceEnabled === 'boolean'
        ? raw.voiceEnabled
        : DEFAULT_AUDIO_PREFERENCES.voiceEnabled,
    musicEnabled:
      typeof raw.musicEnabled === 'boolean'
        ? raw.musicEnabled
        : DEFAULT_AUDIO_PREFERENCES.musicEnabled,
    muted:
      typeof raw.muted === 'boolean'
        ? raw.muted
        : DEFAULT_AUDIO_PREFERENCES.muted,
    masterVolume:
      typeof raw.masterVolume === 'number'
        ? clampVolume(raw.masterVolume)
        : DEFAULT_AUDIO_PREFERENCES.masterVolume,
    dialogueVolume:
      typeof raw.dialogueVolume === 'number'
        ? clampVolume(raw.dialogueVolume)
        : DEFAULT_AUDIO_PREFERENCES.dialogueVolume,
  };
}

export function loadAudioPreferences(): AudioPreferences {
  if (typeof window === 'undefined') {
    return { ...DEFAULT_AUDIO_PREFERENCES };
  }
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_AUDIO_PREFERENCES };
    return sanitizeAudioPreferences(JSON.parse(raw) as Partial<AudioPreferences>);
  } catch {
    return { ...DEFAULT_AUDIO_PREFERENCES };
  }
}

export function saveAudioPreferences(prefs: AudioPreferences): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      AUDIO_PREFS_STORAGE_KEY,
      JSON.stringify(sanitizeAudioPreferences(prefs))
    );
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

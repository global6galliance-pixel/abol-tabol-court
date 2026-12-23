import React from 'react';
import {
  FastForward,
  Mic,
  MicOff,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AudioPreferences } from '../dialogue/audioPreferences';
import { DialogueTurn } from '../dialogue/dialogueTypes';

import { VoicePlaybackMode } from '../dialogue/voiceEngine';

interface AudioControlsBarProps {
  audioPrefs: AudioPreferences;
  onUpdatePrefs: (patch: Partial<AudioPreferences>) => void;
  currentTurn: DialogueTurn | null;
  turnIndex: number;
  totalTurns: number;
  isSpeaking?: boolean;
  isSequenceComplete: boolean;
  playbackMode?: VoicePlaybackMode;
  hasBengaliVoice: boolean;
  onReplayTurn: () => void;
  onNextTurn: () => void;
  onSkipSequence: () => void;
}

export const AudioControlsBar: React.FC<AudioControlsBarProps> = ({
  audioPrefs,
  onUpdatePrefs,
  currentTurn,
  turnIndex,
  totalTurns,
  isSpeaking = false,
  isSequenceComplete,
  playbackMode = 'silent-visual',
  hasBengaliVoice,
  onReplayTurn,
  onNextTurn,
  onSkipSequence,
}) => {
  const hasMoreTurns = totalTurns > 1 && turnIndex < totalTurns - 1;
  const isAudiblyActive =
    audioPrefs.voiceEnabled &&
    !audioPrefs.muted &&
    audioPrefs.masterVolume > 0 &&
    audioPrefs.dialogueVolume > 0;

  return (
    <div
      data-testid="dialogue-audio-bar"
      data-speaking={isSpeaking ? 'true' : 'false'}
      data-playback-mode={playbackMode}
      className="px-4 sm:px-6 py-2.5 bg-[#160b08]/95 border-y border-[#d4a853]/25 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5"
    >
      {/* Left: Dialogue sequence status & playback controls */}
      <div className="flex flex-wrap items-center gap-2">
        {currentTurn ? (
          <div className="flex items-center gap-1.5 text-xs text-[#e8dcc8] min-w-0">
            <span className="font-mono-tabular font-bold text-[#d4a853] whitespace-nowrap">
              Line {Math.min(turnIndex + 1, totalTurns)}/{totalTurns}
            </span>
            <span aria-hidden="true" className="text-[#d4a853]/40">
              ·
            </span>
            <span className="font-semibold text-[#f6efe0] truncate max-w-[165px] xl:max-w-[200px]">
              {currentTurn.speakerLabel}
            </span>
          </div>
        ) : (
          <span className="text-xs text-[#cbbba0]">Courtroom ready</span>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {currentTurn && (
            <button
              type="button"
              onClick={onReplayTurn}
              aria-label="Replay current dialogue"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg bg-[#2b1710] hover:bg-[#3a2016] border border-[#d4a853]/35 text-xs font-semibold text-[#f6efe0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#d4a853]" />
              Replay
            </button>
          )}

          {totalTurns > 1 && (
            <button
              type="button"
              onClick={onNextTurn}
              disabled={!hasMoreTurns}
              aria-label="Next dialogue line"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg bg-[#d4a853] hover:bg-[#e1b866] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-bold text-[#1a0f0c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
              Next
            </button>
          )}

          {!isSequenceComplete && currentTurn && (
            <button
              type="button"
              onClick={onSkipSequence}
              aria-label="Skip remaining dialogue"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg bg-[#24130d] hover:bg-[#362018] border border-[#d4a853]/25 text-xs font-medium text-[#cbbba0] hover:text-[#f6efe0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" />
              Skip
            </button>
          )}
        </div>
      </div>

      {/* Right: Voice enable, mute, master volume, dialogue volume */}
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-2">
        <button
          type="button"
          onClick={() => onUpdatePrefs({ musicEnabled: !audioPrefs.musicEnabled })}
          aria-pressed={audioPrefs.musicEnabled}
          aria-label={audioPrefs.musicEnabled ? 'Turn courtroom music off' : 'Turn courtroom music on'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            audioPrefs.musicEnabled
              ? 'bg-[#2b1710] border-[#d4a853]/50 text-[#f6efe0]'
              : 'bg-[#1a0f0c] border-[#d4a853]/20 text-[#cbbba0]'
          }`}
        >
          {audioPrefs.musicEnabled ? 'Music On' : 'Music Off'}
        </button>
        <button
          type="button"
          onClick={() => onUpdatePrefs({ voiceEnabled: !audioPrefs.voiceEnabled })}
          aria-pressed={audioPrefs.voiceEnabled}
          aria-label={
            audioPrefs.voiceEnabled
              ? 'Disable character voice'
              : 'Enable character voice'
          }
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isAudiblyActive
              ? 'bg-[#2b1710] border-[#d4a853]/50 text-[#f6efe0]'
              : 'bg-[#1a0f0c] border-[#d4a853]/20 text-[#cbbba0]'
          }`}
          title={
            !audioPrefs.voiceEnabled
              ? 'Voice disabled (captions only)'
              : audioPrefs.muted || !isAudiblyActive
              ? 'Voice muted or volume at 0% (silent captions)'
              : 'Only exact bundled character recordings are spoken; dynamic or unavailable lines remain captions'
          }
        >
          {audioPrefs.voiceEnabled ? (
            <Mic className="w-3.5 h-3.5 text-[#d4a853]" />
          ) : (
            <MicOff className="w-3.5 h-3.5 text-[#9ca3af]" />
          )}
          {audioPrefs.voiceEnabled ? 'Voice On' : 'Voice Off'}
        </button>

        <button
          type="button"
          onClick={() => onUpdatePrefs({ muted: !audioPrefs.muted })}
          aria-pressed={audioPrefs.muted}
          aria-label={audioPrefs.muted ? 'Unmute courtroom audio' : 'Mute courtroom audio'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            audioPrefs.muted
              ? 'bg-[#451414]/80 border-[#b91c1c]/60 text-[#fca5a5]'
              : 'bg-[#2b1710] border-[#d4a853]/35 text-[#f6efe0]'
          }`}
        >
          {audioPrefs.muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#d4a853]" />
          )}
          {audioPrefs.muted ? 'Muted' : 'Sound On'}
        </button>

      </div>
    </div>
  );
};

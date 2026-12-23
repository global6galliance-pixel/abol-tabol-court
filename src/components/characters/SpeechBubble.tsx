import React from 'react';
import { CharacterId } from '../../characters/characterTypes';

interface SpeechBubbleProps {
  characterId: CharacterId;
  speakerName: string;
  text: string;
  isSpeaking?: boolean;
  variant?: 'active' | 'preview';
  compact?: boolean;
  pointerAlign?: 'center' | 'left' | 'right';
}

const CHARACTER_ACCENT: Record<
  CharacterId,
  { border: string; kicker: string; badge: string }
> = {
  judge: {
    border: 'border-[#b91c1c]',
    kicker: 'text-[#8b1e1e]',
    badge: 'bg-[#b91c1c]/12 text-[#8b1e1e]',
  },
  announcer: {
    border: 'border-[#b8893a]',
    kicker: 'text-[#7c2d12]',
    badge: 'bg-[#d4a853]/20 text-[#6e4726]',
  },
  bailiff: {
    border: 'border-[#6e5c35]',
    kicker: 'text-[#4f4222]',
    badge: 'bg-[#6b5e36]/15 text-[#4a3e1f]',
  },
  defendant: {
    border: 'border-[#8c6239]',
    kicker: 'text-[#5c3a28]',
    badge: 'bg-[#6e4726]/12 text-[#5c3a28]',
  },
};

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  characterId,
  speakerName,
  text,
  isSpeaking = false,
  variant = 'active',
  compact = false,
  pointerAlign = 'center',
}) => {
  const accent = CHARACTER_ACCENT[characterId];
  const pointerPositionClass =
    pointerAlign === 'left'
      ? 'left-8'
      : pointerAlign === 'right'
      ? 'right-8'
      : 'left-1/2 -translate-x-1/2';

  if (variant === 'preview') {
    return (
      <div
        data-speech-bubble="preview"
        data-speaker={characterId}
        className={`relative mt-3 px-3.5 py-2.5 rounded-2xl text-left border bg-[#1a0f0c]/90 border-[#d4a853]/30 text-[#f2e8d5] shadow-md dialogue-bubble-enter`}
      >
        <span
          aria-hidden="true"
          className={`absolute -top-1.5 ${pointerPositionClass} w-3 h-3 rotate-45 border-l border-t bg-[#1a0f0c] border-[#d4a853]/30`}
        />
        <p className="font-dialogue text-xs sm:text-sm leading-relaxed relative z-10">
          “{text}”
        </p>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-speech-bubble="active"
      data-speaker={characterId}
      data-speaking={isSpeaking ? 'true' : 'false'}
      className={`relative w-full ${
        compact ? 'mt-2.5 px-3.5 py-2.5' : 'mt-3 px-4 py-3'
      } rounded-2xl border-2 ${accent.border} parchment-surface text-left shadow-[0_10px_24px_rgba(16,8,5,0.45)] ${
        isSpeaking ? 'dialogue-bubble-speaking' : 'dialogue-bubble-enter'
      }`}
    >
      {/* Pointer arrow pointing upward toward the speaking character */}
      <span
        aria-hidden="true"
        className={`absolute -top-2 ${pointerPositionClass} w-3.5 h-3.5 rotate-45 border-l-2 border-t-2 ${accent.border} bg-[#f7efe0]`}
      />

      {/* Subtle royal inner border frame */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span
            className={`text-[11px] font-bold tracking-wide uppercase ${accent.kicker} truncate`}
          >
            {speakerName}
          </span>
          {isSpeaking && (
            <span
              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${accent.badge} whitespace-nowrap shrink-0`}
            >
              Speaking
            </span>
          )}
        </div>

        <p className="font-dialogue text-sm sm:text-[15px] font-semibold text-[#1c100b] leading-relaxed break-words">
          “{text}”
        </p>
      </div>
    </div>
  );
};

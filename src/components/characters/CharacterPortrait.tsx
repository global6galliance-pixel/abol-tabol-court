import React, { useEffect, useMemo, useRef, useState } from 'react';
import { resolveCharacterExpressionSpec } from '../../characters/characterLogic';
import { COURT_CHARACTERS } from '../../characters/characterRegistry';
import {
  CharacterExpression,
  CharacterId,
  ComicCueType,
} from '../../characters/characterTypes';
import {
  createInitialCharacterRig,
  resolvePuppetAnimationCommand,
} from '../../characters/puppetController';
import { CharacterRigState } from '../../characters/puppetRigTypes';
import { SpeechBubble } from './SpeechBubble';
import { CourtPuppetRig } from './rigs/CourtPuppetRig';

interface CharacterPortraitProps {
  characterId: CharacterId;
  expression: CharacterExpression;
  displayName?: string;
  dialogue?: string;
  isSpeaking?: boolean;
  showBubble?: boolean;
  showOnlyActiveBubble?: boolean;
  hideBubbleOnMobile?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  compact?: boolean;
  hideMeta?: boolean;
  showPersonality?: boolean;
  allowExpressionSwitch?: boolean;
  onExpressionChange?: (expr: CharacterExpression) => void;
  rigState?: CharacterRigState;
  isRigPaused?: boolean;
  animationCue?: string;
  voiceCueId?: string;
  className?: string;
}

const ComicExpressionCue: React.FC<{
  cue: ComicCueType;
  label: string;
  small?: boolean;
}> = ({ cue, label, small = false }) => {
  if (cue === 'none') return null;

  const boxClass = small
    ? 'top-1.5 right-1.5 w-6 h-6 rounded-md'
    : 'top-2 right-2 w-7 h-7 rounded-lg';
  const iconClass = small ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div
      className={`absolute z-10 ${boxClass} bg-[#1a0f0c]/88 border border-[#d4a853]/60 flex items-center justify-center shadow-md pointer-events-none`}
      title={label}
      aria-hidden="true"
    >
      {cue === 'anger' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#ef4444]`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M8 4c1 2 1 4-2 5M16 4c-1 2-1 4 2 5M8 20c1-2 1-4-2-5M16 20c-1-2-1-4 2-5" />
        </svg>
      )}
      {(cue === 'shock' || cue === 'alert') && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#f59e0b]`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 4v9M12 18.5h.01" />
          <path d="M5 6l2 2M19 6l-2 2" strokeWidth="1.8" />
        </svg>
      )}
      {cue === 'confused' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#d4a853]`} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
          <path d="M9.5 9a2.8 2.8 0 0 1 5.3 1.2c0 1.8-2.8 2.2-2.8 4.1M12 18.5h.01" />
        </svg>
      )}
      {cue === 'nervous' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#93c5fd]`} fill="currentColor">
          <path d="M12 3.5c2.2 3.5 4.5 6.4 4.5 9.2a4.5 4.5 0 1 1-9 0c0-2.8 2.3-5.7 4.5-9.2z" opacity="0.88" />
        </svg>
      )}
      {(cue === 'announce' || cue === 'excited') && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#d4a853]`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 13v-2l10-4v10L4 13z" />
          <path d="M18 9c1.2 1.8 1.2 4.2 0 6M20.5 7c2 3 2 7 0 10" />
        </svg>
      )}
      {cue === 'amused' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#d4a853]`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M7 14c1.5 2.5 8.5 2.5 10 0" />
          <path d="M8 9.5c.8-1 2.2-1 3 0M13 9.5c.8-1 2.2-1 3 0" />
        </svg>
      )}
      {cue === 'suspicious' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#d4a853]`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <circle cx="11" cy="11" r="5" />
          <path d="M15 15l4.5 4.5" />
        </svg>
      )}
      {cue === 'facepalm' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#fca5a5]`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <path d="M7 18V9.5a1.2 1.2 0 0 1 2.4 0V13M9.4 13V7.5a1.2 1.2 0 0 1 2.4 0V13M11.8 13V8a1.2 1.2 0 0 1 2.4 0v5M14.2 13v-3a1.2 1.2 0 0 1 2.4 0v6.5a4.8 4.8 0 0 1-9.6 0V13" />
        </svg>
      )}
      {cue === 'pleading' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#f6efe0]`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4l-4 9v6h3v-6l1-3 1 3v6h3v-6l-4-9z" />
        </svg>
      )}
      {cue === 'overconfident' && (
        <svg viewBox="0 0 24 24" className={`${iconClass} text-[#d4a853]`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
        </svg>
      )}
    </div>
  );
};

const SIZE_CLASSES: Record<NonNullable<CharacterPortraitProps['size']>, string> = {
  sm: 'w-24 h-28 sm:w-28 sm:h-32',
  md: 'w-28 h-32 sm:w-36 sm:h-40',
  lg: 'w-32 h-36 sm:w-40 sm:h-44',
  hero: 'w-36 h-40 sm:w-48 sm:h-52',
};

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  characterId,
  expression,
  displayName,
  dialogue,
  isSpeaking = false,
  showBubble = false,
  showOnlyActiveBubble = false,
  hideBubbleOnMobile = false,
  size = 'md',
  compact = false,
  hideMeta = false,
  showPersonality = false,
  allowExpressionSwitch = false,
  onExpressionChange,
  rigState,
  isRigPaused = false,
  animationCue,
  voiceCueId,
  className = '',
}) => {
  const character = COURT_CHARACTERS[characterId];
  const exprSpec = resolveCharacterExpressionSpec(characterId, expression);
  const resolvedName = displayName?.trim() || character.name;

  const fallbackRigState = useMemo<CharacterRigState>(() => {
    const base = createInitialCharacterRig(characterId);
    const resolved = resolvePuppetAnimationCommand(characterId, expression);
    return {
      ...base,
      facialExpression: resolved.facialExpression,
      bodyBehaviour: resolved.bodyBehaviour,
      eyeGaze: resolved.eyeGaze,
      poseVariant: resolved.poseVariant,
      settleAfterMs: resolved.settleAfterMs,
    };
  }, [characterId, expression]);

  const effectiveRigState = rigState ?? fallbackRigState;

  const prevDialogueRef = useRef<string | undefined>(dialogue);
  const [dialogueRevision, setDialogueRevision] = useState(0);

  useEffect(() => {
    if (dialogue !== prevDialogueRef.current) {
      prevDialogueRef.current = dialogue;
      setDialogueRevision((prev) => prev + 1);
    }
  }, [dialogue]);

  const shouldShowBubble =
    Boolean(dialogue) && (!showOnlyActiveBubble || isSpeaking || showBubble);

  return (
    <div
      data-character-id={character.id}
      data-expression={exprSpec.key}
      data-animation-cue={animationCue ?? effectiveRigState.bodyBehaviour}
      data-animation-state={effectiveRigState.bodyBehaviour}
      data-facial-state={effectiveRigState.facialExpression}
      data-speaking={isSpeaking ? 'true' : 'false'}
      data-voice-cue={voiceCueId}
      className={`flex flex-col ${className}`}
    >
      {/* Framed Layered 2D SVG Puppet Stage */}
      <div
        className={`relative mx-auto rounded-xl overflow-hidden bg-[#1a0f0c] transition-all duration-200 ${SIZE_CLASSES[size]} ${
          isSpeaking || showBubble
            ? 'border-2 border-[#d4a853] ring-2 ring-[#d4a853]/35 shadow-[0_8px_28px_rgba(212,168,83,0.32)]'
            : 'border border-[#d4a853]/35 shadow-md'
        }`}
      >
        <CourtPuppetRig rigState={effectiveRigState} isPaused={isRigPaused} />
        <ComicExpressionCue
          cue={exprSpec.comicCue}
          label={exprSpec.label}
          small={size === 'sm'}
        />
      </div>

      {/* Character Identity & Current Expression */}
      {!hideMeta && (
        <div className={`${compact ? 'mt-2' : 'mt-2.5'} text-center`}>
          <p className="font-display text-sm sm:text-base font-bold text-[#f6efe0] leading-snug">
            {resolvedName}
          </p>
          <p
            className={`text-xs text-[#cbbba0] mt-0.5 ${
              showPersonality ? 'min-h-[2.25rem] flex items-center justify-center flex-wrap' : ''
            }`}
          >
            {character.role}
            <span aria-hidden="true" className="mx-1.5 text-[#d4a853]/50">
              ·
            </span>
            <span className="text-[#d4a853] font-medium">{exprSpec.label}</span>
          </p>
        </div>
      )}

      {/* Optional Personality & Visual Trait */}
      {showPersonality && (
        <div className="mt-2 text-center space-y-1">
          <p className="font-bengali text-xs text-[#d4a853]/90">
            {character.bengaliHonorific}
          </p>
          <p className="text-xs text-[#e8dcc8]/85 leading-relaxed">
            {character.personality}
          </p>
        </div>
      )}

      {/* Animated Speech Bubble */}
      {shouldShowBubble && dialogue && (
        <div className={hideBubbleOnMobile ? 'hidden lg:block w-full' : 'w-full'}>
          <SpeechBubble
            key={dialogueRevision}
            characterId={characterId}
            speakerName={resolvedName}
            text={dialogue}
            isSpeaking={isSpeaking}
            variant={showOnlyActiveBubble || isSpeaking || showBubble ? 'active' : 'preview'}
            compact={compact}
          />
        </div>
      )}

      {/* Optional Interactive Expression Switcher */}
      {allowExpressionSwitch && onExpressionChange && (
        <div
          className="mt-3 pt-3 border-t border-[#d4a853]/15 flex flex-wrap justify-center gap-1.5"
          role="group"
          aria-label={`Select expression for ${resolvedName}`}
        >
          {character.expressionOrder.map((exprKey) => {
            const spec = character.expressions[exprKey];
            const active = exprKey === exprSpec.key;
            return (
              <button
                key={exprKey}
                type="button"
                onClick={() => onExpressionChange(exprKey)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#d4a853] text-[#1a0f0c] font-semibold'
                    : 'bg-[#1a0f0c]/80 text-[#cbbba0] border border-[#d4a853]/20 hover:text-[#f6efe0] hover:border-[#d4a853]/50'
                }`}
              >
                {spec.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

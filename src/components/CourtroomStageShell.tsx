import React from 'react';
import { SceneCharacterEnsemble } from '../characters/characterLogic';
import { COURT_CHARACTERS } from '../characters/characterRegistry';
import { SceneRigMap } from '../characters/puppetRigTypes';
import { COURT_ASSETS, CourtImage, RoyalGavelIcon } from './CourtArtwork';
import { CharacterPortrait } from './characters/CharacterPortrait';
import { SpeechBubble } from './characters/SpeechBubble';

interface CourtroomStageShellProps {
  ensemble: SceneCharacterEnsemble;
  rigMap?: SceneRigMap;
  isRigPaused?: boolean;
  caseNumber?: string;
  stageTitle: string;
  stageSubtitle?: string;
  gavelStriking?: boolean;
  dialogueBar?: React.ReactNode;
  children: React.ReactNode;
}

export const CourtroomStageShell: React.FC<CourtroomStageShellProps> = ({
  ensemble,
  rigMap,
  isRigPaused = false,
  caseNumber,
  stageTitle,
  stageSubtitle,
  gavelStriking = false,
  dialogueBar,
  children,
}) => {
  return (
    <div className="relative rounded-2xl overflow-hidden border-2 border-[#b8893a]/60 bg-[#22120d] shadow-2xl">
      {/* BACKGROUND LAYER: Atmospheric Royal Courtroom Backdrop + Architectural Pillars & Curtains */}
      <div className="relative overflow-hidden border-b border-[#d4a853]/25 bg-[#1a0d09]">
        {/* Softly blended courtroom backdrop illustration */}
        <div className="absolute inset-0 opacity-22 pointer-events-none select-none">
          <CourtImage
            src={COURT_ASSETS.backdrop}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#160a07]/85 via-[#22120d]/70 to-[#1a0d09]/95 pointer-events-none"
        />

        {/* Decorative Bengali Scalloped Arch & Curtain Framing SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 w-full h-10 sm:h-14 pointer-events-none opacity-65"
        >
          {/* Left & Right Royal Crimson Curtain Drapes */}
          <path
            d="M0,0 L210,0 C175,55 95,88 0,115 Z"
            fill="#6b1414"
            stroke="#d4a853"
            strokeWidth="1.5"
          />
          <path
            d="M1200,0 L990,0 C1025,55 1105,88 1200,115 Z"
            fill="#6b1414"
            stroke="#d4a853"
            strokeWidth="1.5"
          />
          {/* Scalloped Palace Arch Crown */}
          <path
            d="M210,0 Q340,42 470,18 Q600,56 730,18 Q860,42 990,0"
            fill="none"
            stroke="#d4a853"
            strokeWidth="2.5"
            opacity="0.7"
          />
        </svg>

        {/* Left & Right Carved Sandstone Pillar Accents (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#5a3b24] via-[#8c6239]/50 to-transparent border-r border-[#d4a853]/25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-[#5a3b24] via-[#8c6239]/50 to-transparent border-l border-[#d4a853]/25 pointer-events-none"
        />

        {/* Courtroom Stage Header Bar */}
        <div className="relative z-10 px-5 sm:px-8 pt-3.5 pb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#d4a853]/15">
          <div>
            <p className="text-xs font-semibold text-[#d4a853]">
              {stageTitle}
            </p>
            {stageSubtitle && (
              <p className="text-xs text-[#cbbba0] mt-0.5">{stageSubtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {caseNumber && (
              <span className="font-mono-tabular text-xs font-semibold text-[#e8dcc8]">
                Docket {caseNumber}
              </span>
            )}
            <RoyalGavelIcon striking={gavelStriking} className="w-6 h-6" />
          </div>
        </div>

        {/* MIDDLE LAYER: Theatrical 4-Character Royal Courtroom Stage */}
        <div className="relative z-10 px-4 sm:px-8 pt-4 pb-5">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-5 items-end">
            {/* Royal Court Announcer (Court Entrance / Left Wing) */}
            <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-center">
              <CharacterPortrait
                characterId="announcer"
                expression={ensemble.announcer.expression}
                dialogue={ensemble.announcer.dialogue}
                isSpeaking={Boolean(
                  ensemble.activeSpeaker === 'announcer' &&
                    (ensemble.announcer.isSpeaking ?? true)
                )}
                showBubble={ensemble.activeSpeaker === 'announcer'}
                showOnlyActiveBubble
                hideBubbleOnMobile
                rigState={rigMap?.announcer}
                isRigPaused={isRigPaused}
                size="sm"
                compact
                className="w-full max-w-[260px]"
              />
            </div>

            {/* Justice Hojoborolo Ray (Elevated Central Royal Bench) */}
            <div className="order-1 col-span-2 lg:order-2 lg:col-span-6 flex flex-col items-center">
              <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#331c14]/90 to-[#24120c]/95 border border-[#d4a853]/45 px-4 pt-4 pb-3 shadow-xl">
                <CharacterPortrait
                  characterId="judge"
                  expression={ensemble.judge.expression}
                  dialogue={ensemble.judge.dialogue}
                  isSpeaking={Boolean(
                    ensemble.activeSpeaker === 'judge' &&
                      (ensemble.judge.isSpeaking ?? true)
                  )}
                  showBubble={ensemble.activeSpeaker === 'judge'}
                  showOnlyActiveBubble
                  hideBubbleOnMobile
                  rigState={rigMap?.judge}
                  isRigPaused={isRigPaused}
                  size="md"
                  compact
                />
                {/* Carved Teakwood Elevated Bench Ledge */}
                <div className="mt-3 pt-2 border-t-2 border-[#b8893a]/60 flex items-center justify-between text-xs text-[#d4a853]">
                  <span className="font-display font-semibold">
                    Supreme Elevated Bench
                  </span>
                  <RoyalGavelIcon striking={gavelStrikeValue(gavelStriking)} className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Royal Bailiff (Guard Post / Right Wing) */}
            <div className="order-3 lg:order-3 lg:col-span-3 flex flex-col items-center">
              <CharacterPortrait
                characterId="bailiff"
                expression={ensemble.bailiff.expression}
                dialogue={ensemble.bailiff.dialogue}
                isSpeaking={Boolean(
                  ensemble.activeSpeaker === 'bailiff' &&
                    (ensemble.bailiff.isSpeaking ?? true)
                )}
                showBubble={ensemble.activeSpeaker === 'bailiff'}
                showOnlyActiveBubble
                hideBubbleOnMobile
                rigState={rigMap?.bailiff}
                isRigPaused={isRigPaused}
                size="sm"
                compact
                className="w-full max-w-[260px]"
              />
            </div>
          </div>

          {/* Mobile Full-Width Active Speech Bubble (avoids cramped 2-col truncation) */}
          {(() => {
            const activeId = ensemble.activeSpeaker;
            const activeCharState = ensemble[activeId];
            if (!activeCharState?.dialogue) return null;
            const activeSpeakerName =
              activeCharState.displayName?.trim() || COURT_CHARACTERS[activeId].name;
            return (
              <div className="mt-3 lg:hidden">
                <SpeechBubble
                  characterId={activeId}
                  speakerName={activeSpeakerName}
                  text={activeCharState.dialogue}
                  isSpeaking={Boolean(activeCharState.isSpeaking ?? true)}
                  variant="active"
                  compact
                />
              </div>
            );
          })()}
        </div>
      </div>

      {/* DIALOGUE & VOICE CONTROL BAR */}
      {dialogueBar}

      {/* FOREGROUND LAYER: Witness Dock (Defendant Opposite Bench) + Active Trial Desk */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#281510] to-[#1e100c]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Defendant at the Carved Wooden Witness Dock */}
          <aside
            aria-label="Defendant on the Dock"
            className="lg:col-span-4 rounded-xl bg-[#1a0d09]/90 border border-[#d4a853]/30 p-4"
          >
            <div className="pb-2.5 mb-3 border-b border-[#d4a853]/20 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#d4a853]">
                Wooden Witness Dock
              </span>
              <span className="text-xs text-[#cbbba0]">Opposite the Bench</span>
            </div>

            <CharacterPortrait
              characterId="defendant"
              expression={ensemble.defendant.expression}
              displayName={ensemble.defendant.displayName}
              dialogue={ensemble.defendant.dialogue}
              isSpeaking={Boolean(
                ensemble.activeSpeaker === 'defendant' &&
                  (ensemble.defendant.isSpeaking ?? true)
              )}
              showBubble={ensemble.activeSpeaker === 'defendant'}
              showOnlyActiveBubble
              hideBubbleOnMobile
              rigState={rigMap?.defendant}
              isRigPaused={isRigPaused}
              size="md"
              compact
            />
          </aside>

          {/* Foreground Court Desk & Active Trial Proceedings */}
          <div className="lg:col-span-8 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
};

function gavelStrikeValue(striking: boolean): boolean {
  return striking;
}

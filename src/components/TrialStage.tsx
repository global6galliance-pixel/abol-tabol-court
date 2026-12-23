import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Gavel,
  Megaphone,
  Scale,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { resolveSceneCharacters } from '../characters/characterLogic';
import { resolveRigMapForTrialEvent } from '../characters/puppetController';
import { usePuppetAnimationController } from '../characters/usePuppetAnimationController';
import { AudioPreferences } from '../dialogue/audioPreferences';
import { buildDialogueSequenceForTrialStep } from '../dialogue/dialogueEngine';
import { useDialogueSequence } from '../dialogue/useDialogueSequence';
import {
  CompletedCaseRecord,
  DefenceOption,
  GeneratedTrialCase,
  JuryVotes,
  JuryChoice,
  SUGGESTED_CRIMES,
  buildVerdictRecord,
  generateTrialCase,
} from '../engine/comedyEngine';
import { soundFX } from '../engine/soundEffects';
import { COURT_CHARACTER_LIST } from '../characters/characterRegistry';
import { CharacterExpression, CharacterId } from '../characters/characterTypes';
import { AudioControlsBar } from './AudioControlsBar';
import { CertificateCard } from './CertificateCard';
import { COURT_ASSETS, CourtImage, RoyalGavelIcon } from './CourtArtwork';
import { CourtroomStageShell } from './CourtroomStageShell';
import { CharacterPortrait } from './characters/CharacterPortrait';

export type TrialStep =
  | 'TITLE_MENU'
  | 'REGISTER_CRIME'
  | 'ANNOUNCEMENT'
  | 'CHARGES'
  | 'DEFENCE'
  | 'VERDICT'
  | 'CERTIFICATE';

interface TrialStageProps {
  step: TrialStep;
  setStep: (step: TrialStep) => void;
  trialResetNonce?: number;
  prefillCrime: string;
  onClearPrefill: () => void;
  onSaveCase: (record: CompletedCaseRecord) => void;
  inspectedRecord: CompletedCaseRecord | null;
  onStartNewTrial: () => void;
  hallCount: number;
  onOpenHallOfShame: () => void;
  audioPrefs: AudioPreferences;
  onUpdateAudioPrefs: (patch: Partial<AudioPreferences>) => void;
  hasUserInteracted: boolean;
  onMarkUserInteracted: () => void;
}

export const TrialStage: React.FC<TrialStageProps> = ({
  step,
  setStep,
  trialResetNonce = 0,
  prefillCrime,
  onClearPrefill,
  onSaveCase,
  inspectedRecord,
  onStartNewTrial,
  hallCount,
  onOpenHallOfShame,
  audioPrefs,
  onUpdateAudioPrefs,
  hasUserInteracted,
  onMarkUserInteracted,
}) => {
  const [defendantName, setDefendantName] = useState('');
  const [crimeInput, setCrimeInput] = useState('');
  const [activeCase, setActiveCase] = useState<GeneratedTrialCase | null>(null);
  const [selectedDefence, setSelectedDefence] = useState<DefenceOption | null>(null);
  const [selectedJuryChoice, setSelectedJuryChoice] =
    useState<'mercy' | 'doublePunishment' | 'makeInspector' | null>(null);
  const [juryVotes, setJuryVotes] = useState<JuryVotes>({
    mercy: 0,
    doublePunishment: 0,
    makeInspector: 0,
  });
  const [finalRecord, setFinalRecord] = useState<CompletedCaseRecord | null>(null);
  const [gavelStrike, setGavelStrike] = useState(false);
  const [homeActiveChar, setHomeActiveChar] = useState<CharacterId>('judge');
  const [homeExpressions, setHomeExpressions] = useState<
    Record<CharacterId, CharacterExpression>
  >({
    judge: 'neutral',
    announcer: 'announcing',
    bailiff: 'neutral',
    defendant: 'nervous',
  });
  const prevStepRef = useRef<TrialStep>(step);
  const prevResetNonceRef = useRef<number>(trialResetNonce);
  const prevHasCrimeTextRef = useRef<boolean>(false);
  const {
    rigMap,
    setCharacterAnimation,
    triggerDialogueEvent,
    setCharacterMouthViseme,
    settleCharacterSpeaking,
    settleAllSpeaking,
    applyRigMap,
    resetAllRigs,
    isPaused,
  } = usePuppetAnimationController();

  useEffect(() => {
    if (prefillCrime) {
      setCrimeInput(prefillCrime);
      setStep('REGISTER_CRIME');
      onClearPrefill();
    }
  }, [prefillCrime, onClearPrefill, setStep]);

  // Step-level baseline character states MUST run BEFORE useDialogueSequence
  // so useDialogueSequence's turn playback effect is never overwritten by applyRigMap.
  useEffect(() => {
    const prev = prevStepRef.current;
    prevStepRef.current = step;
    const isExplicitNewTrialReset = prevResetNonceRef.current !== trialResetNonce;
    prevResetNonceRef.current = trialResetNonce;

    if ((prev !== step || isExplicitNewTrialReset) && step !== 'TITLE_MENU') {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
    }

    if (
      (isExplicitNewTrialReset && !prefillCrime) ||
      (step === 'REGISTER_CRIME' &&
        prev !== 'TITLE_MENU' &&
        prev !== 'REGISTER_CRIME' &&
        !prefillCrime)
    ) {
      setCrimeInput('');
      setActiveCase(null);
      setSelectedDefence(null);
      setFinalRecord(null);
      setSelectedJuryChoice(null);
      setJuryVotes({
        mercy: 0,
        doublePunishment: 0,
        makeInspector: 0,
      });
      setGavelStrike(false);
      prevHasCrimeTextRef.current = false;
      resetAllRigs();
      return;
    }

    applyRigMap(
      resolveRigMapForTrialEvent({
        step,
        selectedDefence,
        juryMajority: finalRecord?.juryMajority,
      })
    );
  }, [
    step,
    trialResetNonce,
    selectedDefence,
    finalRecord?.juryMajority,
    prefillCrime,
    applyRigMap,
    resetAllRigs,
  ]);

  const dialogueSequence = useMemo(
    () =>
      buildDialogueSequenceForTrialStep({
        step,
        defendantName,
        activeCase,
        selectedDefence,
        finalRecord,
        trialResetNonce,
      }),
    // Only recompute sequence when trial step, reset nonce, case, selected defence, or final verdict changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [step, activeCase?.id, selectedDefence?.id, finalRecord?.id, trialResetNonce]
  );

  const dialogue = useDialogueSequence({
    sequence: dialogueSequence,
    audioPrefs,
    hasUserInteracted,
    isMotionPaused: isPaused,
    triggerDialogueEvent,
    setCharacterAnimation,
    setCharacterMouthViseme,
    settleCharacterSpeaking,
    settleAllSpeaking,
  });

  useEffect(() => {
    soundFX.setCharacterSpeaking(dialogue.isSpeaking);
    return () => soundFX.setCharacterSpeaking(false);
  }, [dialogue.isSpeaking]);

  // Subtle reaction once the user enters their crime confession in Step 1
  useEffect(() => {
    if (step !== 'REGISTER_CRIME') {
      prevHasCrimeTextRef.current = false;
      return;
    }

    const hasCrimeText = crimeInput.trim().length >= 6;
    if (hasCrimeText && !prevHasCrimeTextRef.current) {
      const currentSpeaker = dialogue.currentTurn?.speaker;
      if (!(dialogue.isSpeaking && currentSpeaker === 'defendant')) {
        setCharacterAnimation('defendant', 'NERVOUS', {
          facialExpression: 'WORRIED',
          eyeGaze: 'left',
          dialogueIntent: 'REACTING',
          mouthViseme: 'rest',
          force: true,
        });
      }
      if (!(dialogue.isSpeaking && currentSpeaker === 'judge')) {
        setCharacterAnimation('judge', 'HEAD_TILT', {
          facialExpression: 'SUSPICIOUS',
          poseVariant: 'disapprove-hand',
          eyeGaze: 'right',
          dialogueIntent: 'REACTING',
          mouthViseme: 'rest',
          force: true,
        });
      }
    }
    prevHasCrimeTextRef.current = hasCrimeText;
  }, [
    step,
    crimeInput,
    dialogue.isSpeaking,
    dialogue.currentTurn?.speaker,
    setCharacterAnimation,
  ]);

  const triggerGavelAnimation = () => {
    setGavelStrike(false);
    requestAnimationFrame(() => setGavelStrike(true));
  };

  const handleEnterCourt = () => {
    onMarkUserInteracted();
    soundFX.playCourtBell();
    soundFX.playGavelSlam();
    setStep('REGISTER_CRIME');
  };

  const handleSubmitCrime = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crimeInput.trim()) return;

    onMarkUserInteracted();
    const created = generateTrialCase(defendantName, crimeInput);
    setActiveCase(created);
    setSelectedDefence(null);
    setFinalRecord(null);
    setJuryVotes({
      mercy: 0,
      doublePunishment: 0,
      makeInspector: 0,
    });
    setSelectedJuryChoice(null);

    soundFX.playCourtBell();
    soundFX.playDrumRoll();
    triggerGavelAnimation();
    setStep('ANNOUNCEMENT');
  };

  const handleHearCharges = () => {
    onMarkUserInteracted();
    soundFX.playGavelSlam();
    triggerGavelAnimation();
    setStep('CHARGES');
  };

  const handleProceedToDefence = () => {
    onMarkUserInteracted();
    soundFX.playClick();
    setStep('DEFENCE');
  };

  const handleSelectDefence = (option: DefenceOption) => {
    onMarkUserInteracted();
    setSelectedDefence(option);
    soundFX.playShockChord();
    soundFX.playGavelSlam();
    triggerGavelAnimation();
  };

  const handleJuryVote = (key: keyof JuryVotes) => {
    onMarkUserInteracted();
    soundFX.playClick();
    setSelectedJuryChoice(key);
    setJuryVotes({
      mercy: key === 'mercy' ? 1 : 0,
      doublePunishment: key === 'doublePunishment' ? 1 : 0,
      makeInspector: key === 'makeInspector' ? 1 : 0,
    });
    const activeSpeaker = dialogue.isSpeaking ? dialogue.currentTurn?.speaker : null;

    if (key === 'doublePunishment') {
      if (activeSpeaker !== 'defendant') {
        setCharacterAnimation('defendant', 'WORRIED', {
          dialogueIntent: 'REACTING',
          mouthViseme: 'rest',
          force: true,
        });
      }
      if (activeSpeaker !== 'bailiff') {
        setCharacterAnimation('bailiff', 'HEAD_TURN', {
          dialogueIntent: 'LISTENING',
          mouthViseme: 'rest',
          force: true,
        });
      }
    } else if (key === 'mercy') {
      if (activeSpeaker !== 'defendant') {
        setCharacterAnimation('defendant', 'PLEADING', {
          dialogueIntent: 'REACTING',
          mouthViseme: 'rest',
          force: true,
        });
      }
      if (activeSpeaker !== 'judge') {
        setCharacterAnimation('judge', 'SUSPICIOUS', {
          dialogueIntent: 'REACTING',
          mouthViseme: 'rest',
          force: true,
        });
      }
    } else if (activeSpeaker !== 'bailiff') {
      setCharacterAnimation('bailiff', 'CONFUSED', {
        dialogueIntent: 'REACTING',
        mouthViseme: 'rest',
        force: true,
      });
    }
  };

  const handleDeliverVerdict = () => {
    if (!activeCase || !selectedDefence || !selectedJuryChoice) return;

    const juryChoice: JuryChoice =
      selectedJuryChoice === 'mercy'
        ? 'Mercy Requested'
        : selectedJuryChoice === 'makeInspector'
        ? 'Appoint Official Inspector'
        : 'Strict Jury';

    const completed = buildVerdictRecord({
      activeCase,
      selectedDefence,
      juryVotes,
      juryChoice,
    });

    setFinalRecord(completed);
    onSaveCase(completed);
    soundFX.playInkStamp();
    soundFX.playGavelSlam();
    triggerGavelAnimation();
    setStep('VERDICT');
  };

  const handleOpenCertificate = () => {
    soundFX.playVictoryFanfare();
    setStep('CERTIFICATE');
  };

  const handleResetTrial = () => {
    setCrimeInput('');
    setActiveCase(null);
    setSelectedDefence(null);
    setFinalRecord(null);
    setGavelStrike(false);
    resetAllRigs();
    onStartNewTrial();
  };

  const trialSteps: { key: TrialStep; label: string }[] = [
    { key: 'REGISTER_CRIME', label: '01. Confession' },
    { key: 'ANNOUNCEMENT', label: '02. Scandal' },
    { key: 'CHARGES', label: '03. Charges' },
    { key: 'DEFENCE', label: '04. Defence' },
    { key: 'VERDICT', label: '05. Verdict' },
    { key: 'CERTIFICATE', label: '06. Certificate' },
  ];

  const currentIdx = trialSteps.findIndex((s) => s.key === step);

  if (step === 'CERTIFICATE' && (inspectedRecord || finalRecord)) {
    const recordToShow = inspectedRecord ?? finalRecord!;
    return (
      <CertificateCard
        record={recordToShow}
        onStartNewTrial={handleResetTrial}
      />
    );
  }

  const baseSceneEnsemble = resolveSceneCharacters({
    step,
    defendantName,
    activeCase,
    selectedDefence,
    finalRecord,
  });

  const activeTurn = dialogue.currentTurn;
  const sceneEnsemble = activeTurn
    ? {
        ...baseSceneEnsemble,
        activeSpeaker: activeTurn.speaker,
        [activeTurn.speaker]: {
          ...baseSceneEnsemble[activeTurn.speaker],
          expression: activeTurn.emotion,
          dialogue: activeTurn.text,
          isSpeaking: dialogue.isSpeaking,
        },
      }
    : baseSceneEnsemble;

  const dialogueBar = (
    <AudioControlsBar
      audioPrefs={audioPrefs}
      onUpdatePrefs={onUpdateAudioPrefs}
      currentTurn={dialogue.currentTurn}
      turnIndex={dialogue.turnIndex}
      totalTurns={dialogue.totalTurns}
      isSpeaking={dialogue.isSpeaking}
      isSequenceComplete={dialogue.isSequenceComplete}
      playbackMode={dialogue.playbackMode}
      hasBengaliVoice={dialogue.hasBengaliVoice}
      onReplayTurn={() => {
        onMarkUserInteracted();
        dialogue.replayCurrentTurn();
      }}
      onNextTurn={() => {
        onMarkUserInteracted();
        dialogue.nextTurn();
      }}
      onSkipSequence={() => {
        onMarkUserInteracted();
        dialogue.skipSequence();
      }}
    />
  );

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress breadcrumb during active trial (high-contrast on #f7efe0 parchment) */}
      {step !== 'TITLE_MENU' && (
        <nav
          aria-label="Trial progress"
          className="mb-6 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#6e4726]/25"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
            {trialSteps.map((item, idx) => {
              const isCurrent = item.key === step;
              const isDone = idx < currentIdx;
              return (
                <React.Fragment key={item.key}>
                  <span
                    className={`whitespace-nowrap ${
                      isCurrent
                        ? 'text-[#991b1b] font-bold'
                        : isDone
                        ? 'text-[#291811] font-semibold'
                        : 'text-[#5c3a28]/60'
                    }`}
                  >
                    {item.label}
                  </span>
                  {idx < trialSteps.length - 1 && (
                    <span aria-hidden="true" className="text-[#6e4726]/35">
                      /
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {activeCase && (
            <span className="font-mono-tabular text-xs font-semibold text-[#5c3a28]">
              Case {activeCase.caseNumber} · {activeCase.defendantName}
            </span>
          )}
        </nav>
      )}

      {/* STEP 1: TWO-COLUMN THEATRICAL HOMEPAGE (.hero-split) */}
      {step === 'TITLE_MENU' && (() => {
        // Exact 2x2 order: Top-left Announcer, Top-right Judge, Bottom-left Bailiff, Bottom-right Defendant
        const homeOrder: CharacterId[] = [
          'announcer',
          'judge',
          'bailiff',
          'defendant',
        ];
        const homeShortRoles: Record<CharacterId, string> = {
          announcer: 'Royal Court Announcer',
          judge: 'Chief Justice · Presiding',
          bailiff: 'Royal Bailiff',
          defendant: 'Defendant on the Dock',
        };
        const homeLines: Record<CharacterId, string> = {
          judge: 'Order! Order! এই আদালতে চুপচাপ বসে নিজের everyday অপরাধ বলুন!',
          announcer: 'শুনুন, শুনুন! রাজদরবারের scroll খোলা হয়েছে—মামলা শুরু হতে চলেছে!',
          bailiff: 'হুজুর, আমি গেটে straight দাঁড়িয়ে পাহারা দিচ্ছি!',
          defendant: 'Your Honour, আমি কিন্তু তেমন কিছু করিনি—জাস্ট একটা small habit!',
        };
        const activeMeta = COURT_CHARACTER_LIST.find(
          (c) => c.id === homeActiveChar
        );
        const handlePokeCharacter = (charId: CharacterId) => {
          soundFX.playClick();
          onMarkUserInteracted();
          const meta = COURT_CHARACTER_LIST.find((c) => c.id === charId);
          if (!meta) return;
          const currentExpr = homeExpressions[charId];
          const curIdx = meta.expressionOrder.indexOf(currentExpr);
          const nextExpr =
            meta.expressionOrder[(curIdx + 1) % meta.expressionOrder.length];
          setHomeActiveChar(charId);
          setHomeExpressions((prev) => ({ ...prev, [charId]: nextExpr }));
          setCharacterAnimation(charId, nextExpr, {
            dialogueIntent: charId === 'judge' ? 'SPEAKING' : 'REACTING',
            force: true,
          });
        };

        return (
          <section
            aria-label="Abol Tabol Courtroom Entrance"
            className="animate-slide-up max-w-6xl mx-auto"
          >
            <div className="rounded-2xl bg-[radial-gradient(ellipse_at_75%_25%,rgba(212,168,83,0.14),transparent_58%),radial-gradient(ellipse_at_15%_90%,rgba(185,28,28,0.12),transparent_55%),linear-gradient(180deg,#23130e_0%,#140b09_100%)] border border-[#d4a853]/35 shadow-[0_24px_60px_rgba(0,0,0,0.45)] p-5 sm:p-7 lg:p-9">
              <div className="hero-split">
                {/* LEFT COLUMN: Branding, Full Description, Bengali Tagline & CTAs */}
                <div className="text-left min-w-0">
                  <p className="font-mono-tabular text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#d4a853]">
                    ABOL TABOL COURT
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#f6efe0] leading-[1.12] mt-2 text-balance">
                    The Supreme Court of Nonsense
                  </h1>

                  <p className="text-sm sm:text-[15px] lg:text-base text-[#e6dac4] mt-4 leading-relaxed max-w-[60ch]">
                    Everyday procrastination, noon-time sleeping, and secret biryani raids are elevated into full theatrical trials before Justice Hojoborolo Ray—complete with live character voices, courtroom ambience, and gilded conviction decrees.
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#cbbba0] mt-3 leading-relaxed max-w-[60ch]">
                    Inside this fictional Bengali comedy courtroom, ordinary daily habits are prosecuted as absurd crimes—where the Royal Announcer, Chief Justice, Bailiff, and Defendant perform a dramatic and humorous trial from formal indictment to final verdict.
                  </p>

                  <p className="font-bengali text-base sm:text-lg font-bold text-[#fde68a] mt-5 leading-snug">
                    “আপনার ছোট্ট অপরাধ, আমাদের বিশাল বিচার!”
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      data-start="true"
                      onClick={handleEnterCourt}
                      className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-sm sm:text-base shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde68a]"
                    >
                      <RoyalGavelIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      Enter the Court
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        onOpenHallOfShame();
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d4a853]/35 hover:bg-[#362018] text-[#f6efe0] font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
                    >
                      Hall of Shame ({hallCount})
                    </button>
                  </div>
                </div>

                {/* RIGHT COLUMN: 2×2 Live Animated Character Preview Grid */}
                <div className="min-w-0 flex flex-col gap-3">
                  <div
                    className="cast-preview-grid"
                    role="group"
                    aria-label="Courtroom cast preview"
                  >
                    {homeOrder.map((charId) => {
                      const isJudge = charId === 'judge';
                      const isActive = homeActiveChar === charId;
                      const meta = COURT_CHARACTER_LIST.find(
                        (c) => c.id === charId
                      )!;
                      const exprLabel =
                        meta.expressions[homeExpressions[charId]]?.label ??
                        'Neutral';

                      return (
                        <button
                          key={charId}
                          type="button"
                          onClick={() => handlePokeCharacter(charId)}
                          aria-label={`Interact with ${meta.name} (${homeShortRoles[charId]})`}
                          aria-pressed={isActive}
                          className={`cast-mini-card cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853] ${
                            isJudge ? 'is-judge-card' : ''
                          } ${isActive ? 'is-active' : ''}`}
                        >
                          <CharacterPortrait
                            characterId={charId}
                            expression={homeExpressions[charId]}
                            isSpeaking={isActive}
                            size={isJudge ? 'md' : 'sm'}
                            compact
                            hideMeta
                            rigState={rigMap[charId]}
                            isRigPaused={isPaused}
                          />
                          <span className="cast-mini-name">{meta.name}</span>
                          <span className="cast-mini-role">
                            {homeShortRoles[charId]}
                            <span aria-hidden="true" className="mx-1 text-[#d4a853]/55">
                              ·
                            </span>
                            <span className="text-[#d4a853]">{exprLabel}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive live character quote line */}
                  <div className="rounded-xl bg-[#120907]/80 border border-[#d4a853]/22 px-3.5 py-2.5 text-xs text-[#f6efe0] leading-snug text-center">
                    <span className="font-bengali">
                      “{homeLines[homeActiveChar]}”
                    </span>
                    {activeMeta && (
                      <span className="ml-1.5 text-[#d4a853] font-semibold whitespace-nowrap">
                        — {activeMeta.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* STEP 2: REGISTER YOUR CRIME */}
      {step === 'REGISTER_CRIME' && (
        <section className="animate-slide-up">
          <CourtroomStageShell
            ensemble={sceneEnsemble}
            rigMap={rigMap}
            isRigPaused={isPaused}
            stageTitle="Step 1 · Sworn Confession at the Witness Dock"
            stageSubtitle="Justice Hojoborolo Ray awaits your entirely ordinary admission."
            gavelStriking={gavelStrike}
            dialogueBar={dialogueBar}
          >
            <div className="bg-[#2a1812] border border-[#d4a853]/25 rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#d4a853]">
                Court Clerk’s Ledger
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f6efe0] mt-1 text-balance">
                Register Your Everyday Crime
              </h2>
              <p className="text-sm text-[#cbbba0] mt-1">
                Confess any completely normal thing you did recently. The Supreme Court will immediately blow it out of proportion.
              </p>

              <form onSubmit={handleSubmitCrime} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="defendant-name"
                    className="block text-sm font-semibold text-[#f6efe0] mb-2"
                  >
                    Defendant’s Name
                  </label>
                  <input
                    id="defendant-name"
                    type="text"
                    value={defendantName}
                    onChange={(e) => setDefendantName(e.target.value)}
                    placeholder="Enter your name (e.g. Sayak, Rupsha, Anirban)"
                    maxLength={60}
                    className="w-full rounded-xl bg-[#1a0f0c] border border-[#d4a853]/30 px-4 py-3 text-base text-[#f6efe0] placeholder:text-[#cbbba0]/45 focus:outline-none focus:border-[#d4a853]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="crime-input"
                    className="block text-sm font-semibold text-[#f6efe0] mb-2"
                  >
                    Your Alleged Everyday Activity
                  </label>
                  <textarea
                    id="crime-input"
                    rows={3}
                    required
                    value={crimeInput}
                    onChange={(e) => setCrimeInput(e.target.value)}
                    placeholder='Example: "I slept until 12 PM." or "I ate my friend’s biryani without asking."'
                    maxLength={220}
                    className="w-full rounded-xl bg-[#1a0f0c] border border-[#d4a853]/30 px-4 py-3 text-base text-[#f6efe0] placeholder:text-[#cbbba0]/45 focus:outline-none focus:border-[#d4a853] resize-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#cbbba0] mb-3">
                    Or pick a notorious campus/everyday confession:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SUGGESTED_CRIMES.map((sample) => {
                      const selected = crimeInput === sample;
                      return (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => {
                            soundFX.playClick();
                            setCrimeInput(sample);
                          }}
                          className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#d4a853]/18 border-[#d4a853] text-[#f6efe0] font-medium'
                              : 'bg-[#1a0f0c]/70 border-[#d4a853]/20 text-[#e8dcc8] hover:border-[#d4a853]/50 hover:bg-[#362018]'
                          }`}
                        >
                          {sample}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-4">
                  <button
                    type="submit"
                    disabled={!crimeInput.trim()}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] disabled:opacity-45 text-white font-semibold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Gavel className="w-5 h-5" />
                    Submit to the Court
                  </button>
                </div>
              </form>
            </div>
          </CourtroomStageShell>
        </section>
      )}

      {/* STEP 3: DRAMATIC COURTROOM ANNOUNCEMENT */}
      {step === 'ANNOUNCEMENT' && activeCase && (
        <section className="animate-court-shake">
          <CourtroomStageShell
            ensemble={sceneEnsemble}
            rigMap={rigMap}
            isRigPaused={isPaused}
            caseNumber={activeCase.caseNumber}
            stageTitle="Step 2 · Royal Proclamation & Scandal Alert"
            stageSubtitle="The Royal Court Announcer unfurls the scroll before a stunned Bench."
            gavelStriking={gavelStrike}
            dialogueBar={dialogueBar}
          >
            <div className="bg-[#2a1812] border-2 border-[#b91c1c] rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2.5 text-[#fca5a5] text-xs font-bold tracking-wider uppercase">
                <Megaphone className="w-4 h-4 text-[#ef4444]" />
                Breaking Royal Bulletin · National Scandal Alert
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f6efe0] leading-snug mt-4 text-balance">
                {activeCase.scandalHeadline}
              </h2>

              <div className="rounded-xl bg-[#1a0f0c] border border-[#d4a853]/25 p-5 mt-5">
                <p className="text-xs font-semibold text-[#d4a853] mb-1.5">
                  Royal Court Announcer Proclaims:
                </p>
                <p className="text-base text-[#f6efe0] leading-relaxed">
                  {activeCase.narratorAnnouncement}
                </p>
                <p className="text-sm text-[#fca5a5] mt-3 font-medium">
                  Accused: {activeCase.defendantName} · Confessed Act: “{activeCase.rawCrime}”
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleHearCharges}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[#d4a853] hover:bg-[#e1b866] text-[#1a0f0c] font-bold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RoyalGavelIcon striking={gavelStrike} className="w-5 h-5" />
                  Hear the Charges
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CourtroomStageShell>
        </section>
      )}

      {/* STEP 4: ABSURD CHARGES & FICTIONAL LAWS */}
      {step === 'CHARGES' && activeCase && (
        <section className="animate-slide-up">
          <CourtroomStageShell
            ensemble={sceneEnsemble}
            rigMap={rigMap}
            isRigPaused={isPaused}
            caseNumber={activeCase.caseNumber}
            stageTitle="Step 3 · Reading of the Fictional Royal Statute"
            stageSubtitle={`Bailiff Gobordhan guards the dock while ${activeCase.sectionCode} is invoked.`}
            gavelStriking={gavelStrike}
            dialogueBar={dialogueBar}
          >
            <div className="parchment-surface rounded-2xl border-2 border-[#b8893a] p-6 sm:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#6e4726]/20">
                  <span className="font-mono-tabular text-xs font-bold text-[#991b1b]">
                    THREE-COUNT INDICTMENT · {activeCase.caseNumber}
                  </span>
                  <span className="text-xs font-semibold text-[#5c3a28]">
                    {activeCase.categoryLabel} · {activeCase.gravity}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#7c2d12] uppercase tracking-wide">
                      Primary Statute Invoked
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#291811] mt-1 text-balance">
                      {activeCase.sectionCode}: {activeCase.actTitle}
                    </h2>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#5c3a28] shrink-0">
                    {1 + activeCase.additionalSections.length} supported{' '}
                    {activeCase.additionalSections.length === 0 ? 'offence' : 'offences'}
                  </span>
                </div>

                <div className="charge-list">
                  {activeCase.indictmentCounts.map((count) => {
                    const isPrimary = count.kind === 'primary-offence';
                    const isRelated = count.kind === 'related-offence';
                    const itemVariant = isPrimary
                      ? 'is-primary'
                      : isRelated
                      ? 'is-related'
                      : 'is-particular';
                    const countLabelTone = isPrimary
                      ? 'text-[#991b1b]'
                      : isRelated
                      ? 'text-[#7c2d12]'
                      : 'text-[#5c3a28]';

                    return (
                      <article
                        key={count.countNumber}
                        className={`charge-item ${itemVariant}`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="charge-code">
                            {count.sectionCode
                              ? count.sectionCode
                              : `Under ${count.underSectionCode}`}
                          </span>
                          <span
                            className={`text-[11px] font-semibold leading-none ${countLabelTone}`}
                          >
                            <span className="font-mono-tabular font-bold tracking-wider uppercase">
                              {count.countNumber}
                            </span>
                            <span aria-hidden="true" className="mx-1.5 opacity-45">
                              ·
                            </span>
                            <span>{count.classificationLabel}</span>
                          </span>
                        </div>

                        <h3 className="font-display text-base sm:text-[1.06rem] font-bold text-[#1c100b] leading-snug mt-2 break-words">
                          {count.chargeTitle}
                        </h3>

                        {count.kind !== 'particular' && (
                          <p className="text-[11px] font-semibold text-[#7c2d12] mt-0.5 break-words">
                            {count.actTitle}
                          </p>
                        )}

                        <p className="text-xs sm:text-[13px] text-[#3e2723] mt-1.5 leading-relaxed break-words">
                          {count.explanation}
                        </p>

                        <p className="text-[11px] sm:text-xs text-[#5c3a28] mt-2.5 pt-2 border-t border-[#6e4726]/15 leading-relaxed break-words">
                          <strong className="text-[#7c2d12]">Evidence:</strong>{' '}
                          {count.supportingEvidence}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#6e4726]/20 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#5c3a28]">
                  Defendant on Dock: <strong>{activeCase.defendantName}</strong> ·{' '}
                  {activeCase.additionalSections.length > 0
                    ? 'Secondary counts cite independently supported related statutes.'
                    : 'Only one offence is supported; Counts II & III document factual particulars.'}
                </span>
                <button
                  type="button"
                  onClick={handleProceedToDefence}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Defend Yourself
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CourtroomStageShell>
        </section>
      )}

      {/* STEP 5: DEFEND YOURSELF + JUDGE REACTION + AUDIENCE JURY */}
      {step === 'DEFENCE' && activeCase && (
        <section className="animate-slide-up">
          <CourtroomStageShell
            ensemble={sceneEnsemble}
            rigMap={rigMap}
            isRigPaused={isPaused}
            caseNumber={activeCase.caseNumber}
            stageTitle="Step 4 · Cross-Examination & Jury Choice"
            stageSubtitle={`Offer your finest excuse for: "${activeCase.rawCrime}"`}
            gavelStriking={gavelStrike}
            dialogueBar={dialogueBar}
          >
            <div className="space-y-6">
              <div className="bg-[#2a1812] border border-[#d4a853]/25 rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#d4a853]">
                  Choose Your Defence Argument
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f6efe0] mt-1 text-balance">
                  How Do You Plead?
                </h2>

                <div className="space-y-3 mt-5">
                  {activeCase.defences.map((option, idx) => {
                    const isPicked = selectedDefence?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectDefence(option)}
                        className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-[#d4a853]/18 border-[#d4a853] text-[#f6efe0]'
                            : 'bg-[#1a0f0c]/75 border-[#d4a853]/20 text-[#e8dcc8] hover:border-[#d4a853]/50 hover:bg-[#362018]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-mono-tabular text-xs font-bold text-[#d4a853] mt-1 shrink-0">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              {option.strategyLabel && (
                                <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#d4a853]">
                                  {option.strategyLabel}
                                </span>
                              )}
                              <span className="text-[11px] text-[#cbbba0]/85">
                                {option.aggravationLevel}
                              </span>
                            </div>
                            <span className="block text-base font-medium leading-snug">
                              {option.argument}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Explicit Judge Reaction Callout */}
                {selectedDefence && (
                  <div className="mt-5 rounded-xl bg-[#1a0f0c] border border-[#d4a853]/35 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#d4a853]">
                        Bench Reaction · {selectedDefence.aggravationLevel}
                      </span>
                      <RoyalGavelIcon striking={gavelStrike} className="w-5 h-5" />
                    </div>
                    <p className="text-base text-[#f6efe0] mt-2 leading-relaxed font-medium">
                      “{selectedDefence.judgeReaction}”
                    </p>
                  </div>
                )}
              </div>

              {/* Jury choice panel (appears once a defence is selected) */}
              {selectedDefence && (
                <div className="animate-slide-up bg-[#2a1812] border border-[#d4a853]/30 rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#d4a853]" />
                      <h3 className="font-display text-lg font-bold text-[#f6efe0]">
                          Jury Choice
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-[#cbbba0] mt-1">
                      Choose the court’s recommendation before the gavel falls.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => handleJuryVote('mercy')}
                        aria-pressed={selectedJuryChoice === 'mercy'}
                        className={`rounded-xl p-4 text-center transition-all cursor-pointer ${
                          selectedJuryChoice === 'mercy'
                            ? 'bg-[#d4a853]/20 border-2 border-[#d4a853] shadow-[0_0_18px_rgba(212,168,83,0.18)]'
                            : 'bg-[#1a0f0c] border border-[#d4a853]/25 hover:bg-[#362018]'
                        }`}
                    >
                        <span className="block text-sm font-bold text-[#e8dcc8]">
                          Mercy Requested
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleJuryVote('doublePunishment')}
                        aria-pressed={selectedJuryChoice === 'doublePunishment'}
                        className={`rounded-xl p-4 text-center transition-all cursor-pointer ${
                          selectedJuryChoice === 'doublePunishment'
                            ? 'bg-[#991b1b]/35 border-2 border-[#ef4444] shadow-[0_0_18px_rgba(239,68,68,0.16)]'
                            : 'bg-[#1a0f0c] border border-[#b91c1c]/45 hover:bg-[#362018]'
                        }`}
                    >
                        <span className="block text-sm font-bold text-[#fca5a5]">
                          Strict Jury
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleJuryVote('makeInspector')}
                        aria-pressed={selectedJuryChoice === 'makeInspector'}
                        className={`rounded-xl p-4 text-center transition-all cursor-pointer ${
                          selectedJuryChoice === 'makeInspector'
                            ? 'bg-[#d4a853]/20 border-2 border-[#d4a853] shadow-[0_0_18px_rgba(212,168,83,0.18)]'
                            : 'bg-[#1a0f0c] border border-[#d4a853]/25 hover:bg-[#362018]'
                        }`}
                    >
                        <span className="block text-sm font-bold text-[#e8dcc8]">
                          Appoint Official Inspector
                      </span>
                    </button>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={handleDeliverVerdict}
                      disabled={!selectedJuryChoice}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Scale className="w-5 h-5" />
                      Deliver Final Verdict
                    </button>
                  </div>
                </div>
              )}
            </div>
          </CourtroomStageShell>
        </section>
      )}

      {/* STEP 6: FINAL VERDICT */}
      {step === 'VERDICT' && finalRecord && (
        <section className="animate-court-shake">
          <CourtroomStageShell
            ensemble={sceneEnsemble}
            rigMap={rigMap}
            isRigPaused={isPaused}
            caseNumber={finalRecord.caseNumber}
            stageTitle="Step 5 · Final Royal Decree"
            stageSubtitle="Sealed before the Royal Court Announcer, Bailiff, and stunned Defendant."
            gavelStriking={gavelStrike}
            dialogueBar={dialogueBar}
          >
            <div className="parchment-surface rounded-2xl border-2 border-[#b8893a] p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#6e4726]/20">
                <div>
                  <p className="text-xs font-bold text-[#991b1b] uppercase tracking-wider">
                    Final Decree · {finalRecord.caseNumber}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#291811] mt-1">
                    The Bench Has Spoken!
                  </h2>
                </div>

                <div className={`animate-stamp-slam inline-flex items-center gap-2 border-4 px-4 py-2 rounded-lg font-mono-tabular text-sm sm:text-base font-extrabold tracking-widest shrink-0 select-none ${
                  finalRecord.verdictOutcome === 'mercy' ||
                  finalRecord.verdictOutcome === 'acquitted'
                    ? 'border-emerald-700 text-emerald-800'
                    : finalRecord.verdictOutcome === 'investigation'
                    ? 'border-[#d4a853] text-[#7c2d12]'
                    : 'border-[#b91c1c] text-[#b91c1c]'
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                  {finalRecord.verdictTitle}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-6 items-center">
                <div className="md:col-span-4">
                  <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-2 border-[#b8893a] shadow-md bg-[#efe2c6]">
                    <CourtImage
                      src={COURT_ASSETS.seal}
                      alt="Official Seal of the Abol Tabol Court"
                      className="w-full h-full object-cover"
                      fallbackTitle="Royal Seal"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div>
                    <p className="text-xs font-bold text-[#7c2d12]">
                      {finalRecord.verdictOutcome === 'acquitted'
                        ? 'Accused Acquitted'
                        : finalRecord.verdictOutcome === 'investigation'
                        ? 'Defendant Under Investigation'
                        : finalRecord.verdictOutcome === 'mercy'
                        ? 'Defendant Granted Mercy'
                        : 'Defendant Convicted'}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#1c100b]">
                      {finalRecord.defendantName}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#7c2d12]">
                      Jury Choice · {finalRecord.juryMajority}
                    </p>
                    <p className="text-sm text-[#4a2e20] mt-0.5">
                      {finalRecord.verdictSummary ||
                        `Violated ${finalRecord.sectionCode} (${finalRecord.actTitle})`}
                    </p>
                    {finalRecord.additionalSections &&
                      finalRecord.additionalSections.length > 0 && (
                        <p className="text-xs font-mono-tabular text-[#6e4726] mt-1">
                          Supported related{' '}
                          {finalRecord.additionalSections.length > 1
                            ? 'statutes'
                            : 'statute'}
                          :{' '}
                          {finalRecord.additionalSections
                            .map((s) => s.sectionCode)
                            .join(', ')}
                        </p>
                      )}
                  </div>

                  <div className="rounded-xl bg-[#b91c1c]/10 border border-[#b91c1c]/30 p-5">
                    <p className="text-xs font-bold text-[#991b1b]">
                      Mandated Absurd Punishment
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#1c100b] mt-1 text-balance">
                      {finalRecord.punishment}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#6e4726]/20 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    handleResetTrial();
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#6e4726]/30 text-[#291811] hover:bg-[#6e4726]/10 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Try Another Crime
                </button>

                <button
                  type="button"
                  onClick={handleOpenCertificate}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-base shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Award className="w-5 h-5" />
                  {finalRecord.verdictOutcome === 'acquitted'
                    ? 'Claim Certificate of Acquittal'
                    : finalRecord.verdictOutcome === 'investigation'
                    ? 'Claim Investigation Certificate'
                    : finalRecord.verdictOutcome === 'mercy'
                    ? 'Claim Certificate of Mercy'
                    : 'Claim Certificate of Guilt'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CourtroomStageShell>
        </section>
      )}
    </div>
  );
};

import { CourtTrialStep } from '../characters/characterLogic';
import { COURT_CHARACTERS } from '../characters/characterRegistry';
import { CharacterExpression, CharacterId } from '../characters/characterTypes';
import { DialoguePerformanceIntent } from '../characters/puppetRigTypes';
import {
  CompletedCaseRecord,
  DefenceOption,
  GeneratedTrialCase,
} from '../engine/comedyEngine';
import {
  CATEGORY_DIALOGUE_PACKS,
  CUSTOM_DEFENCE_LINES,
  FALLBACK_DIALOGUE_PACK,
} from './dialogueDatabase';
import {
  RECORDED_ANNOUNCEMENT_DIALOGUE,
  RECORDED_CATEGORY_DIALOGUE,
  RECORDED_CHARGE_REACTION_DIALOGUE,
  RECORDED_DEFENCE_DIALOGUE,
  RECORDED_COURT_CLOSING_LINES as COURT_CLOSING_LINES,
  RECORDED_COURT_ENTRY_DIALOGUE as COURT_ENTRY_DIALOGUE,
  RECORDED_JURY_REACTION_LINES as JURY_REACTION_LINES,
  RECORDED_VERDICT_DIALOGUE_LINES as VERDICT_DIALOGUE_LINES,
} from './recordedDialogue';
import {
  CastReactionCue,
  DialogueLineTemplate,
  DialogueSequence,
  DialogueStageKey,
  DialogueTurn,
} from './dialogueTypes';
import {
  defaultVariationManager,
  DialogueVariationManager,
} from './variationManager';

export { defaultVariationManager, DialogueVariationManager };

/**
 * Resets cross-trial variation history. Pass a numeric seed for deterministic
 * test runs.
 */
export function resetDialogueHistory(seed?: number): void {
  defaultVariationManager.resetSession(seed);
}

function formatCrimeSnippet(rawCrime?: string): string {
  const cleaned = (rawCrime ?? '').trim().replace(/^["']|["']$/g, '');
  if (!cleaned) return 'এই অদ্ভুত কাজ';
  return cleaned.length > 72 ? `${cleaned.slice(0, 69)}...` : cleaned;
}

const TARGET_LABEL_MAP: Record<string, string> = {
  friend: 'বন্ধুর',
  friends: 'বন্ধুদের',
  roommate: 'roommate-এর',
  flatmate: 'flatmate-এর',
  sister: 'sister-এর',
  brother: 'brother-এর',
  mother: 'মায়ের',
  mom: 'মায়ের',
  mum: 'মায়ের',
  father: 'বাবার',
  dad: 'বাবার',
  parents: 'মা-বাবার',
  teacher: 'স্যারের',
  professor: 'স্যারের',
  sir: 'স্যারের',
  boss: 'বসের',
  manager: 'ম্যানেজারের',
  colleague: 'সহকর্মীর',
  family: 'পরিবারের',
  neighbour: 'প্রতিবেশীর',
  neighbor: 'প্রতিবেশীর',
  partner: 'সঙ্গীর',
  wife: 'স্ত্রীর',
  husband: 'স্বামীর',
  cousin: 'কাজিনের',
  aunt: 'মাসির',
  uncle: 'কাকার',
  grandma: 'ঠাকুমার',
  grandmother: 'ঠাকুমার',
};

function formatTargetNote(target?: string | null): string {
  const trimmed = (target ?? '').trim();
  if (!trimmed) return 'অন্যের';
  const normalized = trimmed.toLowerCase().replace(/['’]s$/, '');
  if (TARGET_LABEL_MAP[normalized]) {
    return TARGET_LABEL_MAP[normalized];
  }
  if (/[\u0980-\u09FF]/.test(trimmed)) {
    return trimmed.endsWith('র') || trimmed.endsWith('এর')
      ? trimmed
      : `${trimmed}-এর`;
  }
  return `${trimmed}-এর`;
}

function formatObjectNote(
  categoryId?: string,
  objectOrActivity?: string | null
): string {
  const trimmed = (objectOrActivity ?? '').trim();
  if (trimmed) return trimmed;
  switch (categoryId) {
    case 'food-offence':
      return 'খাবার';
    case 'procrastination':
      return 'কাজটা';
    case 'academic-negligence':
      return 'পড়াশোনা';
    case 'household-offence':
      return 'ঘরের কাজ';
    case 'entertainment-offence':
      return 'সিরিজ';
    case 'digital-addiction':
      return 'ফোন';
    case 'cha-addiction':
      return 'চা';
    default:
      return 'বিষয়টা';
  }
}

function formatQuantityNote(
  categoryId?: string,
  quantityRaw?: string | null
): string {
  const trimmed = (quantityRaw ?? '').trim();
  if (trimmed) return trimmed;
  switch (categoryId) {
    case 'cha-addiction':
      return 'বেশ কয়েক কাপ';
    case 'procrastination':
      return 'বেশ কিছুদিন';
    case 'fridge-staring':
      return 'বারবার';
    default:
      return 'বেশ কয়েকবার';
  }
}

function stripLeadingPreposition(value: string): string {
  return value.replace(/^(until|till|for|by)\s+/i, '').trim();
}

interface TemplateVars {
  name: string;
  crimeNote: string;
  sectionCode: string;
  actTitle: string;
  verdictTitle: string;
  punishment: string;
  targetNote: string;
  objectNote: string;
  quantityNote: string;
  timeNote: string;
  customDefence: string;
}

function formatStandaloneTimeNote(rawTime: string): string {
  const trimmed = rawTime.trim();
  if (/^(until|till)\s+/i.test(trimmed)) {
    return `${trimmed.replace(/^(until|till)\s+/i, '').trim()} পর্যন্ত`;
  }
  if (/^for\s+/i.test(trimmed)) {
    return `${trimmed.replace(/^for\s+/i, '').trim()} ধরে`;
  }
  return trimmed;
}

function interpolateTemplate(
  templateText: string,
  vars: TemplateVars
): { text: string; wasInterpolated: boolean } {
  const rawTime = vars.timeNote.trim();
  const bareTime = stripLeadingPreposition(rawTime);
  const standaloneTime = formatStandaloneTimeNote(rawTime);

  const rendered = templateText
    .replace(/\{timeNote\}(\s+(?:পর্যন্ত|ধরে))/g, `${bareTime}$1`)
    .replaceAll('{timeNote}', standaloneTime)
    .replaceAll('{name}', vars.name)
    .replaceAll('{crimeNote}', `“${vars.crimeNote}”`)
    .replaceAll('{sectionCode}', vars.sectionCode)
    .replaceAll('{actTitle}', vars.actTitle)
    .replaceAll('{verdictTitle}', vars.verdictTitle)
    .replaceAll('{punishment}', vars.punishment)
    .replaceAll('{targetNote}', vars.targetNote)
    .replaceAll('{objectNote}', vars.objectNote)
    .replaceAll('{quantityNote}', vars.quantityNote)
    .replaceAll('{customDefence}', `“${vars.customDefence}”`);

  return {
    text: rendered,
    wasInterpolated: rendered !== templateText,
  };
}

function resolveDialogueIntentFromEmotion(
  speaker: CharacterId,
  emotion: CharacterExpression
): DialoguePerformanceIntent {
  if (emotion === 'angry') return 'ANGRY';
  if (emotion === 'shocked') return 'SURPRISED';
  if (emotion === 'pleading') return 'PLEADING';
  if (speaker === 'bailiff' && emotion === 'confused') return 'SPEAKING';
  return 'SPEAKING';
}

function resolveSpeakerFromTemplate(
  template: DialogueLineTemplate,
  fallback: CharacterId
): CharacterId {
  const prefix = template.voiceAssetId.split('/')[0];
  if (
    prefix === 'judge' ||
    prefix === 'announcer' ||
    prefix === 'bailiff' ||
    prefix === 'defendant'
  ) {
    return prefix;
  }
  return fallback;
}

function computeTurnDurationMs(speaker: CharacterId, text: string): number {
  const words = text.trim().split(/\s+/).length;
  const msPerWord =
    speaker === 'announcer'
      ? 235
      : speaker === 'judge'
      ? 285
      : speaker === 'bailiff'
      ? 265
      : 255;
  const raw = 1350 + words * msPerWord;
  return Math.max(2400, Math.min(8500, raw));
}

function createTurn(params: {
  sequenceId: string;
  index: number;
  speaker: CharacterId;
  template: DialogueLineTemplate;
  text: string;
  isDynamic: boolean;
  stageKey: DialogueStageKey;
  variationBucket: string;
  caseId?: string;
  sectionCode?: string;
  speakerDisplayName?: string;
  reactionToOthers?: Partial<Record<CharacterId, CastReactionCue>>;
}): DialogueTurn {
  const {
    sequenceId,
    index,
    speaker,
    template,
    text,
    isDynamic,
    stageKey,
    variationBucket,
    caseId,
    sectionCode,
    speakerDisplayName,
    reactionToOthers,
  } = params;

  const emotion: CharacterExpression = template.emotion ?? 'neutral';
  const charName =
    speaker === 'defendant' && speakerDisplayName?.trim()
      ? speakerDisplayName.trim()
      : COURT_CHARACTERS[speaker].name;

  // Strictly forbid prerecorded MP3 playback whenever displayed text differs from the fixed template
  const canUsePrerecordedAudio = !isDynamic && text === template.text;

  return {
    id: `${sequenceId}-turn-${index}`,
    templateId: template.id,
    speaker,
    speakerLabel: charName,
    text,
    emotion,
    dialogueIntent: resolveDialogueIntentFromEmotion(speaker, emotion),
    voiceAssetId: canUsePrerecordedAudio ? template.voiceAssetId : '',
    voiceAssetPath: canUsePrerecordedAudio
      ? `/audio/${template.voiceAssetId}.mp3`
      : '',
    speechSource: canUsePrerecordedAudio ? 'fixed' : 'dynamic',
    canUsePrerecordedAudio,
    stageKey,
    variationBucket,
    caseId,
    sectionCode,
    durationMs: computeTurnDurationMs(speaker, text),
    reactionToOthers,
  };
}

function resolveCategoryPack(categoryId?: string) {
  if (categoryId && CATEGORY_DIALOGUE_PACKS[categoryId]) {
    return CATEGORY_DIALOGUE_PACKS[categoryId];
  }
  return FALLBACK_DIALOGUE_PACK;
}

function resolveJuryPool(juryMajority?: string): {
  pool: DialogueLineTemplate[];
  bucketCategory: string;
} {
  const normalized = (juryMajority ?? '').toLowerCase();
  if (normalized.includes('mercy')) {
    return { pool: JURY_REACTION_LINES.mercy, bucketCategory: 'jury-mercy' };
  }
  if (normalized.includes('inspector')) {
    return {
      pool: JURY_REACTION_LINES.makeInspector,
      bucketCategory: 'jury-inspector',
    };
  }
  return {
    pool: JURY_REACTION_LINES.doublePunishment,
    bucketCategory: 'jury-double',
  };
}

function resolveClosingPool(
  manager: DialogueVariationManager,
  trialId: string | undefined,
  categoryId: string
): {
  speaker: CharacterId;
  template: DialogueLineTemplate;
  bucketKey: string;
} {
  const taggedPool: Array<{
    speaker: CharacterId;
    template: DialogueLineTemplate;
  }> = [
    ...COURT_CLOSING_LINES.bailiff.map((template) => ({
      speaker: 'bailiff' as CharacterId,
      template,
    })),
    ...COURT_CLOSING_LINES.judge.map((template) => ({
      speaker: 'judge' as CharacterId,
      template,
    })),
    ...COURT_CLOSING_LINES.announcer.map((template) => ({
      speaker: 'announcer' as CharacterId,
      template,
    })),
  ];

  const picked = manager.pick({
    pool: taggedPool.map((item) => item.template),
    character: 'bailiff',
    stage: 'courtClosing',
    categoryKey: categoryId,
    trialId,
  });

  const matched = taggedPool.find(
    (item) => item.template.id === picked.template.id
  );
  const speaker =
    matched?.speaker ?? resolveSpeakerFromTemplate(picked.template, 'bailiff');

  return {
    speaker,
    template: picked.template,
    bucketKey: picked.bucketKey,
  };
}

export interface BuildDialogueSequenceParams {
  step: CourtTrialStep;
  defendantName?: string;
  activeCase?: GeneratedTrialCase | null;
  selectedDefence?: DefenceOption | null;
  customDefenceText?: string;
  finalRecord?: CompletedCaseRecord | null;
  /** Optional isolated manager for deterministic testing */
  variationManager?: DialogueVariationManager;
  /** Optional legacy history buffer; ignored when variationManager is supplied */
  historyBuffer?: string[];
  trialResetNonce?: number;
}

export function buildDialogueSequenceForTrialStep(
  params: BuildDialogueSequenceParams
): DialogueSequence {
  const {
    step,
    defendantName,
    activeCase,
    selectedDefence,
    customDefenceText,
    finalRecord,
    variationManager = defaultVariationManager,
    historyBuffer,
    trialResetNonce = 0,
  } = params;

  // When a caller passes a fresh empty array (`historyBuffer: []`) without a custom manager,
  // isolate that call with a temporary manager so unit tests remain clean and independent.
  const manager =
    params.variationManager ??
    (historyBuffer && historyBuffer.length === 0
      ? new DialogueVariationManager()
      : variationManager);

  const accusedName =
    finalRecord?.defendantName ||
    activeCase?.defendantName ||
    defendantName?.trim() ||
    'The Accused Citizen';

  const caseId = finalRecord?.id || activeCase?.id;
  const trialId = caseId || `entry-${trialResetNonce}`;
  const categoryId =
    finalRecord?.categoryId || activeCase?.categoryId || 'general-mischief';

  const sectionCode =
    finalRecord?.sectionCode ||
    activeCase?.sectionCode ||
    'Section 999-A (Miscellaneous Nonsense)';

  const actTitle =
    finalRecord?.actTitle ||
    activeCase?.actTitle ||
    'The General Mischief & Everyday Nonsense Act';

  const details = activeCase?.analysis?.details;
  const cleanedCustomDefence = (customDefenceText ?? '').trim();

  const vars: TemplateVars = {
    name: accusedName,
    crimeNote: formatCrimeSnippet(finalRecord?.rawCrime || activeCase?.rawCrime),
    sectionCode,
    actTitle,
    verdictTitle: finalRecord?.verdictTitle || 'GUILTY OF EXTREME NONSENSE',
    punishment:
      finalRecord?.punishment ||
      'Serve as Honorary Inspector of Confused Pigeons.',
    targetNote: formatTargetNote(details?.target),
    objectNote: formatObjectNote(categoryId, details?.objectOrActivity),
    quantityNote: formatQuantityNote(categoryId, details?.quantity?.raw),
    timeNote: details?.timeReference?.trim() || 'অনেকক্ষণ',
    customDefence: cleanedCustomDefence || 'নিজের অজুহাত',
  };

  const pack = resolveCategoryPack(categoryId);

  // Stage A: Court Entry
  if (step === 'REGISTER_CRIME') {
    const seqId = `seq-entry-${trialResetNonce}`;
    const ann = manager.pick({
      pool: COURT_ENTRY_DIALOGUE.announcer,
      character: 'announcer',
      stage: 'courtEntry',
      categoryKey: 'shared',
      trialId,
    });
    const judge = manager.pick({
      pool: COURT_ENTRY_DIALOGUE.judge,
      character: 'judge',
      stage: 'courtEntry',
      categoryKey: 'shared',
      trialId,
    });
    const bai = manager.pick({
      pool: COURT_ENTRY_DIALOGUE.bailiff,
      character: 'bailiff',
      stage: 'courtEntry',
      categoryKey: 'shared',
      trialId,
    });
    const def = manager.pick({
      pool: COURT_ENTRY_DIALOGUE.defendant,
      character: 'defendant',
      stage: 'courtEntry',
      categoryKey: 'shared',
      trialId,
    });

    return {
      sequenceId: seqId,
      step,
      turns: [
        createTurn({
          sequenceId: seqId,
          index: 0,
          speaker: 'announcer',
          template: ann.template,
          text: ann.template.text,
          isDynamic: false,
          stageKey: 'courtEntry',
          variationBucket: ann.bucketKey,
          reactionToOthers: {
            judge: { facialExpression: 'NEUTRAL', bodyBehaviour: 'BREATHING' },
            bailiff: { facialExpression: 'NEUTRAL', poseVariant: 'alert-stance' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 1,
          speaker: 'judge',
          template: judge.template,
          text: judge.template.text,
          isDynamic: false,
          stageKey: 'courtEntry',
          variationBucket: judge.bucketKey,
          reactionToOthers: {
            defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
            bailiff: { eyeGaze: 'judge' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 2,
          speaker: 'defendant',
          template: def.template,
          text: def.template.text,
          isDynamic: false,
          stageKey: 'courtEntry',
          variationBucket: def.bucketKey,
          speakerDisplayName: accusedName,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 3,
          speaker: 'bailiff',
          template: bai.template,
          text: bai.template.text,
          isDynamic: false,
          stageKey: 'courtEntry',
          variationBucket: bai.bucketKey,
          reactionToOthers: {
            judge: { facialExpression: 'NEUTRAL', eyeGaze: 'right' },
            defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
          },
        }),
      ],
    };
  }

  // Stages B, D, E, F: Announcement → Judge Questioning → Defendant First Reaction → Bailiff Observation
  if (step === 'ANNOUNCEMENT' && activeCase) {
    const seqId = `seq-announcement-${activeCase.id}`;
    const preferredAnnKw = details?.target
      ? '{targetNote}'
      : details?.quantity?.raw
      ? '{quantityNote}'
      : details?.objectOrActivity
      ? '{objectNote}'
      : details?.timeReference
      ? '{timeNote}'
      : undefined;
    const preferredJudgeKw = details?.quantity?.raw
      ? '{quantityNote}'
      : details?.objectOrActivity
      ? '{objectNote}'
      : details?.timeReference
      ? '{timeNote}'
      : undefined;
    const preferredBailiffKw = details?.target
      ? '{targetNote}'
      : details?.objectOrActivity
      ? '{objectNote}'
      : undefined;

    const ann = manager.pick({
      pool: RECORDED_ANNOUNCEMENT_DIALOGUE.announcer,
      character: 'announcer',
      stage: 'announcement',
      categoryKey: categoryId,
      trialId,
      preferredKeyword: preferredAnnKw,
    });
    const judge = manager.pick({
      pool: RECORDED_ANNOUNCEMENT_DIALOGUE.judge,
      character: 'judge',
      stage: 'judgeQuestioning',
      categoryKey: categoryId,
      trialId,
      preferredKeyword: preferredJudgeKw,
    });
    const def = manager.pick({
      pool: RECORDED_ANNOUNCEMENT_DIALOGUE.defendant,
      character: 'defendant',
      stage: 'defendantReaction',
      categoryKey: categoryId,
      trialId,
    });
    const bai = manager.pick({
      pool: RECORDED_ANNOUNCEMENT_DIALOGUE.bailiff,
      character: 'bailiff',
      stage: 'bailiffObservation',
      categoryKey: categoryId,
      trialId,
      preferredKeyword: preferredBailiffKw,
    });

    const annRendered = interpolateTemplate(ann.template.text, vars);
    const judgeRendered = interpolateTemplate(judge.template.text, vars);
    const defRendered = interpolateTemplate(def.template.text, vars);
    const baiRendered = interpolateTemplate(bai.template.text, vars);

    return {
      sequenceId: seqId,
      step,
      turns: [
        createTurn({
          sequenceId: seqId,
          index: 0,
          speaker: 'announcer',
          template: ann.template,
          text: annRendered.text,
          isDynamic: annRendered.wasInterpolated,
          stageKey: 'announcement',
          variationBucket: ann.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'SHOCKED', bodyBehaviour: 'SHOCKED', poseVariant: 'gavel-raise' },
            bailiff: { facialExpression: 'CONFUSED', eyeGaze: 'judge', poseVariant: 'turn-to-judge' },
            defendant: { facialExpression: 'SHOCKED', bodyBehaviour: 'SHOCKED' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 1,
          speaker: 'judge',
          template: judge.template,
          text: judgeRendered.text,
          isDynamic: judgeRendered.wasInterpolated,
          stageKey: 'judgeQuestioning',
          variationBucket: judge.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
            bailiff: { eyeGaze: 'judge', poseVariant: 'alert-stance' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 2,
          speaker: 'defendant',
          template: def.template,
          text: defRendered.text,
          isDynamic: defRendered.wasInterpolated,
          stageKey: 'defendantReaction',
          variationBucket: def.bucketKey,
          caseId,
          sectionCode,
          speakerDisplayName: accusedName,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
            bailiff: { facialExpression: 'CONFUSED', eyeGaze: 'left' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 3,
          speaker: 'bailiff',
          template: bai.template,
          text: baiRendered.text,
          isDynamic: baiRendered.wasInterpolated,
          stageKey: 'bailiffObservation',
          variationBucket: bai.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', bodyBehaviour: 'HEAD_TILT' },
            defendant: { facialExpression: 'PLEADING', poseVariant: 'plead-hands' },
          },
        }),
      ],
    };
  }

  // Stages C, D, F, E: Formal Charge Presentation → Judge Questioning → Bailiff Observation → Defendant Reaction
  // Per-trial `trialId` ensures ZERO repeats of lines already spoken during ANNOUNCEMENT.
  if (step === 'CHARGES' && activeCase) {
    const seqId = `seq-charges-${activeCase.id}`;
    const ann = manager.pick({
      pool: RECORDED_CATEGORY_DIALOGUE[categoryId] ? [RECORDED_CATEGORY_DIALOGUE[categoryId].announcer] : pack.announcerCharge,
      character: 'announcer',
      stage: 'chargePresentation',
      categoryKey: categoryId,
      trialId,
      fallbackText: `শুনুন সবাই! ${sectionCode} — “${actTitle}” অনুযায়ী আনুষ্ঠানিক চার্জ পড়া হচ্ছে!`,
      fallbackVoiceAssetId: 'announcer/charges_statute',
    });
    const judge = manager.pick({
      pool: pack.judgeChargeQuestion,
      character: 'judge',
      stage: 'judgeQuestioning',
      categoryKey: categoryId,
      trialId,
    });
    const recordedCategoryJudge = RECORDED_CATEGORY_DIALOGUE[categoryId]?.judge;
    const bai = manager.pick({
      pool: RECORDED_CHARGE_REACTION_DIALOGUE.bailiff,
      character: 'bailiff',
      stage: 'bailiffObservation',
      categoryKey: categoryId,
      trialId,
    });
    const def = manager.pick({
      pool: RECORDED_CHARGE_REACTION_DIALOGUE.defendant,
      character: 'defendant',
      stage: 'defendantReaction',
      categoryKey: categoryId,
      trialId,
    });

    const annRendered = interpolateTemplate(ann.template.text, vars);
    const effectiveJudgeTemplate = recordedCategoryJudge ?? judge.template;
    const judgeRendered = interpolateTemplate(effectiveJudgeTemplate.text, vars);
    const baiRendered = interpolateTemplate(bai.template.text, vars);
    const defRendered = interpolateTemplate(def.template.text, vars);

    // Keep the spoken line byte-for-byte identical to its recorded J09–J22 clip.
    // Additional indictment counts remain visible in the case/charge UI, not appended to speech.
    const finalJudgeText = judgeRendered.text;
    const judgeIsDynamic = judgeRendered.wasInterpolated;

    return {
      sequenceId: seqId,
      step,
      turns: [
        createTurn({
          sequenceId: seqId,
          index: 0,
          speaker: 'announcer',
          template: ann.template,
          text: annRendered.text,
          isDynamic: annRendered.wasInterpolated,
          stageKey: 'chargePresentation',
          variationBucket: ann.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
            defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 1,
          speaker: 'judge',
          template: effectiveJudgeTemplate,
          text: finalJudgeText,
          isDynamic: judgeIsDynamic,
          stageKey: 'judgeQuestioning',
          variationBucket: judge.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            bailiff: { facialExpression: 'CONFUSED', eyeGaze: 'judge', poseVariant: 'turn-to-judge' },
            defendant: { facialExpression: 'PLEADING', poseVariant: 'plead-hands' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 2,
          speaker: 'bailiff',
          template: bai.template,
          text: baiRendered.text,
          isDynamic: baiRendered.wasInterpolated,
          stageKey: 'bailiffObservation',
          variationBucket: bai.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', eyeGaze: 'right' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 3,
          speaker: 'defendant',
          template: def.template,
          text: defRendered.text,
          isDynamic: defRendered.wasInterpolated,
          stageKey: 'defendantReaction',
          variationBucket: def.bucketKey,
          caseId,
          sectionCode,
          speakerDisplayName: accusedName,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
          },
        }),
      ],
    };
  }

  // Stages G, H, I: Defence Presentation → Bailiff Reaction to Defence → Judge Rebuttal
  if (step === 'DEFENCE' && activeCase) {
    // Custom free-text defence path: explicitly responds to what the user typed
    if (cleanedCustomDefence.length > 0) {
      const seqId = `seq-defence-custom-${activeCase.id}`;
      const defPick = manager.pick({
        pool: CUSTOM_DEFENCE_LINES.defendant,
        character: 'defendant',
        stage: 'defencePresentation',
        categoryKey: 'custom-free-text',
        trialId,
      });
      const baiPick = manager.pick({
        pool: RECORDED_DEFENCE_DIALOGUE.bailiff,
        character: 'bailiff',
        stage: 'bailiffDefenceReaction',
        categoryKey: 'custom-free-text',
        trialId,
      });
      const judgePick = manager.pick({
        pool: RECORDED_DEFENCE_DIALOGUE.judge,
        character: 'judge',
        stage: 'judgeRebuttal',
        categoryKey: 'custom-free-text',
        trialId,
      });

      const defRendered = interpolateTemplate(defPick.template.text, vars);
      const baiRendered = interpolateTemplate(baiPick.template.text, vars);
      const judgeRendered = interpolateTemplate(judgePick.template.text, vars);

      return {
        sequenceId: seqId,
        step,
        turns: [
          createTurn({
            sequenceId: seqId,
            index: 0,
            speaker: 'announcer',
            template: RECORDED_DEFENCE_DIALOGUE.announcer[0],
            text: RECORDED_DEFENCE_DIALOGUE.announcer[0].text,
            isDynamic: false,
            stageKey: 'defencePresentation',
            variationBucket: 'recorded-defence-intro',
            caseId,
            sectionCode,
          }),
          createTurn({
            sequenceId: seqId,
            index: 1,
            speaker: 'defendant',
            template: defPick.template,
            text: defRendered.text,
            isDynamic: true,
            stageKey: 'defencePresentation',
            variationBucket: defPick.bucketKey,
            caseId,
            sectionCode,
            speakerDisplayName: accusedName,
            reactionToOthers: {
              judge: { facialExpression: 'SUSPICIOUS', bodyBehaviour: 'HEAD_TILT', eyeGaze: 'right' },
              announcer: { facialExpression: 'HAPPY', poseVariant: 'scroll-announce' },
            },
          }),
          createTurn({
            sequenceId: seqId,
            index: 2,
            speaker: 'bailiff',
            template: baiPick.template,
            text: baiRendered.text,
            isDynamic: baiRendered.wasInterpolated,
            stageKey: 'bailiffDefenceReaction',
            variationBucket: baiPick.bucketKey,
            caseId,
            sectionCode,
            reactionToOthers: {
              judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
              defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
            },
          }),
          createTurn({
            sequenceId: seqId,
            index: 3,
            speaker: 'judge',
            template: judgePick.template,
            text: judgeRendered.text,
            isDynamic: judgeRendered.wasInterpolated,
            stageKey: 'judgeRebuttal',
            variationBucket: judgePick.bucketKey,
            caseId,
            sectionCode,
            reactionToOthers: {
              defendant: { facialExpression: 'WORRIED', poseVariant: 'plead-hands' },
              bailiff: { facialExpression: 'CONFUSED', eyeGaze: 'judge' },
              announcer: { facialExpression: 'SHOCKED', poseVariant: 'scroll-announce' },
            },
          }),
        ],
      };
    }

    if (!selectedDefence) {
      const seqId = `seq-defence-prompt-${activeCase.id}`;
      const promptText = `${accusedName}, আদালত শুনছে! আপনার কাছে কী funny বা logical excuse আছে, এখনই বলুন!`;
      return {
        sequenceId: seqId,
        step,
        turns: [
          createTurn({
            sequenceId: seqId,
            index: 0,
            speaker: 'announcer',
            template: RECORDED_DEFENCE_DIALOGUE.announcer[0],
            text: RECORDED_DEFENCE_DIALOGUE.announcer[0].text,
            isDynamic: false,
            stageKey: 'defencePresentation',
            variationBucket: 'recorded-defence-intro',
            caseId,
            sectionCode,
          }),
          createTurn({
            sequenceId: seqId,
            index: 1,
            speaker: 'judge',
            template: {
              id: `def-prompt-judge-${categoryId}`,
              text: promptText,
              emotion: 'suspicious',
              voiceAssetId: 'judge/defence_prompt',
            },
            text: promptText,
            isDynamic: true,
            stageKey: 'defencePresentation',
            variationBucket: `judge::defencePrompt::${categoryId}`,
            caseId,
            sectionCode,
            reactionToOthers: {
              defendant: { facialExpression: 'PLEADING', poseVariant: 'plead-hands' },
              bailiff: { facialExpression: 'WORRIED', poseVariant: 'alert-stance' },
            },
          }),
          createTurn({
            sequenceId: seqId,
            index: 2,
            speaker: 'defendant',
            template: COURT_ENTRY_DIALOGUE.defendant[0],
            text: COURT_ENTRY_DIALOGUE.defendant[0].text,
            isDynamic: false,
            stageKey: 'defencePresentation',
            variationBucket: `defendant::defencePrompt::${categoryId}`,
            caseId,
            sectionCode,
            speakerDisplayName: accusedName,
            reactionToOthers: {
              judge: { facialExpression: 'SUSPICIOUS', bodyBehaviour: 'HEAD_TILT' },
            },
          }),
        ],
      };
    }

    const seqId = `seq-defence-${activeCase.id}-${selectedDefence.id}`;
    const lookupKey =
      selectedDefence.dialogueAnchorId &&
      pack.defendantPleaLinesByDefenceId[selectedDefence.dialogueAnchorId]
        ? selectedDefence.dialogueAnchorId
        : selectedDefence.id;
    const defPool = RECORDED_DEFENCE_DIALOGUE.defendant;
    const hasContextualPlea = false; // use the exact recorded D06 line in strict recorded mode
    const defPick = hasContextualPlea
      ? {
          bucketKey: `defendant::defencePresentation::${categoryId}:${selectedDefence.id}`,
          template: {
            id: `def-ctx-${selectedDefence.id}`,
            text: selectedDefence.spokenPlea!.trim(),
            emotion:
              selectedDefence.tone === 'audacious' ||
              selectedDefence.tone === 'technical'
                ? ('overconfident' as CharacterExpression)
                : selectedDefence.tone === 'baffled'
                ? ('nervous' as CharacterExpression)
                : ('pleading' as CharacterExpression),
            voiceAssetId: 'defendant/fallback_plea_1',
          },
        }
      : defPool?.length
      ? manager.pick({
          pool: defPool,
          character: 'defendant',
          stage: 'defencePresentation',
          categoryKey: `${categoryId}:${lookupKey}`,
          trialId,
        })
      : {
          bucketKey: `defendant::defencePresentation::${categoryId}:${selectedDefence.id}`,
          template: {
            id: `def-plea-${selectedDefence.id}`,
            text: `Your Honour, আমি নির্দোষ! ${selectedDefence.argument}`,
            emotion:
              selectedDefence.aggravationLevel === 'Suspiciously Philosophical'
                ? ('overconfident' as CharacterExpression)
                : ('pleading' as CharacterExpression),
            voiceAssetId: 'defendant/fallback_plea_1',
          },
        };

    const bailiffBucket =
      selectedDefence.aggravationLevel === 'Maximum Outrage'
        ? 'maximumOutrage'
        : selectedDefence.aggravationLevel === 'Suspiciously Philosophical'
        ? 'philosophical'
        : 'mildContempt';
    const baiPick = manager.pick({
      pool: RECORDED_DEFENCE_DIALOGUE.bailiff,
      character: 'bailiff',
      stage: 'bailiffDefenceReaction',
      categoryKey: `${categoryId}:${bailiffBucket}`,
      trialId,
    });

    const judgePool = RECORDED_DEFENCE_DIALOGUE.judge;
    const hasContextualRebuttal = false; // use the exact recorded J06–J08 line in strict recorded mode
    const judgePick = hasContextualRebuttal
      ? {
          bucketKey: `judge::judgeRebuttal::${categoryId}:${selectedDefence.id}`,
          template: {
            id: `judge-ctx-${selectedDefence.id}`,
            text: selectedDefence.spokenJudgeRebuttal!.trim(),
            emotion:
              selectedDefence.aggravationLevel === 'Maximum Outrage'
                ? ('angry' as CharacterExpression)
                : selectedDefence.aggravationLevel ===
                  'Suspiciously Philosophical'
                ? ('suspicious' as CharacterExpression)
                : ('facepalm' as CharacterExpression),
            voiceAssetId: 'judge/fallback_harmless_rebuttal',
          },
        }
      : judgePool?.length
      ? manager.pick({
          pool: judgePool,
          character: 'judge',
          stage: 'judgeRebuttal',
          categoryKey: `${categoryId}:${lookupKey}`,
          trialId,
        })
      : {
          bucketKey: `judge::judgeRebuttal::${categoryId}:${selectedDefence.id}`,
          template: {
            id: `judge-rebuttal-${selectedDefence.id}`,
            text: `Objection! এই অজুহাত আমি মানছি না! ${selectedDefence.judgeReaction}`,
            emotion:
              selectedDefence.aggravationLevel === 'Maximum Outrage'
                ? ('angry' as CharacterExpression)
                : selectedDefence.aggravationLevel ===
                  'Suspiciously Philosophical'
                ? ('suspicious' as CharacterExpression)
                : ('facepalm' as CharacterExpression),
            voiceAssetId: 'judge/fallback_harmless_rebuttal',
          },
        };

    const defRendered = interpolateTemplate(defPick.template.text, vars);
    const baiRendered = interpolateTemplate(baiPick.template.text, vars);
    const judgeRendered = interpolateTemplate(judgePick.template.text, vars);
    const defIsDynamic =
      hasContextualPlea || !defPool?.length || defRendered.wasInterpolated;
    const judgeIsDynamic =
      hasContextualRebuttal ||
      !judgePool?.length ||
      judgeRendered.wasInterpolated;

    return {
      sequenceId: seqId,
      step,
      turns: [
        createTurn({
          sequenceId: seqId,
          index: 0,
          speaker: 'announcer',
          template: RECORDED_DEFENCE_DIALOGUE.announcer[0],
          text: RECORDED_DEFENCE_DIALOGUE.announcer[0].text,
          isDynamic: false,
          stageKey: 'defencePresentation',
          variationBucket: 'recorded-defence-intro',
          caseId,
          sectionCode,
        }),
        createTurn({
          sequenceId: seqId,
          index: 1,
          speaker: 'defendant',
          template: defPick.template,
          text: defRendered.text,
          isDynamic: defIsDynamic,
          stageKey: 'defencePresentation',
          variationBucket: defPick.bucketKey,
          caseId,
          sectionCode,
          speakerDisplayName: accusedName,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', bodyBehaviour: 'HEAD_TILT', eyeGaze: 'right' },
            announcer: { facialExpression: 'HAPPY', poseVariant: 'scroll-announce' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 2,
          speaker: 'bailiff',
          template: baiPick.template,
          text: baiRendered.text,
          isDynamic: baiRendered.wasInterpolated,
          stageKey: 'bailiffDefenceReaction',
          variationBucket: baiPick.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'SUSPICIOUS', poseVariant: 'disapprove-hand' },
            defendant: { facialExpression: 'WORRIED', bodyBehaviour: 'NERVOUS' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 3,
          speaker: 'judge',
          template: judgePick.template,
          text: judgeRendered.text,
          isDynamic: judgeIsDynamic,
          stageKey: 'judgeRebuttal',
          variationBucket: judgePick.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            defendant: {
              facialExpression:
                selectedDefence.aggravationLevel === 'Mild Contempt'
                  ? 'PLEADING'
                  : 'WORRIED',
              poseVariant: 'plead-hands',
            },
            bailiff: {
              facialExpression:
                selectedDefence.aggravationLevel === 'Maximum Outrage'
                  ? 'SHOCKED'
                  : 'CONFUSED',
              eyeGaze: 'judge',
            },
            announcer: { facialExpression: 'SHOCKED', poseVariant: 'scroll-announce' },
          },
        }),
      ],
    };
  }

  // Stages J, K, L, M, N: Jury Reaction → Verdict Announcement → Punishment Announcement → Defendant Final Reaction → Court Closing
  if ((step === 'VERDICT' || step === 'CERTIFICATE') && finalRecord) {
    const seqId = `seq-verdict-${finalRecord.id}`;

    const juryMeta = resolveJuryPool(finalRecord.juryMajority);
    const juryPick = manager.pick({
      pool: juryMeta.pool,
      character: 'announcer',
      stage: 'juryReaction',
      categoryKey: juryMeta.bucketCategory,
      trialId,
    });
    const jurySpeaker = resolveSpeakerFromTemplate(juryPick.template, 'bailiff');

    const judgeIntro = manager.pick({
      pool: VERDICT_DIALOGUE_LINES.judgeIntro,
      character: 'judge',
      stage: 'verdictAnnouncement',
      categoryKey: categoryId,
      trialId,
    });
    const annSeal = manager.pick({
      pool: VERDICT_DIALOGUE_LINES.announcerPunishment,
      character: 'announcer',
      stage: 'punishmentAnnouncement',
      categoryKey: categoryId,
      trialId,
    });
    const closingPick = resolveClosingPool(manager, trialId, categoryId);

    const juryRendered = interpolateTemplate(juryPick.template.text, vars);
    const jRendered = interpolateTemplate(judgeIntro.template.text, vars);
    const aRendered = interpolateTemplate(annSeal.template.text, vars);
    const cRendered = interpolateTemplate(closingPick.template.text, vars);

    return {
      sequenceId: seqId,
      step,
      turns: [
        createTurn({
          sequenceId: seqId,
          index: 0,
          speaker: jurySpeaker,
          template: juryPick.template,
          text: juryRendered.text,
          isDynamic: juryRendered.wasInterpolated,
          stageKey: 'juryReaction',
          variationBucket: juryPick.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: {
              facialExpression:
                finalRecord.juryMajority === 'Mercy Requested'
                  ? 'SUSPICIOUS'
                  : 'HAPPY',
              poseVariant: 'gavel-raise',
            },
            defendant: {
              facialExpression:
                finalRecord.juryMajority === 'Mercy Requested'
                  ? 'PLEADING'
                  : 'WORRIED',
            },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 1,
          speaker: 'announcer',
          template: annSeal.template,
          text: aRendered.text,
          isDynamic: aRendered.wasInterpolated,
          stageKey: 'punishmentAnnouncement',
          variationBucket: annSeal.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            judge: { facialExpression: 'HAPPY', poseVariant: 'disapprove-hand' },
            defendant: { facialExpression: 'EMBARRASSED', poseVariant: 'defeated' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 2,
          speaker: 'judge',
          template: judgeIntro.template,
          text: jRendered.text,
          isDynamic: jRendered.wasInterpolated,
          stageKey: 'verdictAnnouncement',
          variationBucket: judgeIntro.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            defendant: { facialExpression: 'SHOCKED', bodyBehaviour: 'SHOCKED' },
            bailiff: { facialExpression: 'NEUTRAL', poseVariant: 'alert-stance' },
          },
        }),
        createTurn({
          sequenceId: seqId,
          index: 3,
          speaker: closingPick.speaker,
          template: closingPick.template,
          text: cRendered.text,
          isDynamic: cRendered.wasInterpolated,
          stageKey: 'courtClosing',
          variationBucket: closingPick.bucketKey,
          caseId,
          sectionCode,
          reactionToOthers: {
            defendant: { facialExpression: 'EMBARRASSED', poseVariant: 'defeated' },
            judge: { facialExpression: 'NEUTRAL', bodyBehaviour: 'BREATHING' },
          },
        }),
      ],
    };
  }

  return {
    sequenceId: `seq-idle-${step}`,
    step,
    turns: [],
  };
}

import { CourtTrialStep } from '../characters/characterLogic';
import { CharacterExpression, CharacterId } from '../characters/characterTypes';
import {
  BodyAnimationState,
  DialoguePerformanceIntent,
  EyeGazeDirection,
  FacialExpressionState,
  PuppetPoseVariant,
} from '../characters/puppetRigTypes';

export type DialogueStageKey =
  | 'courtEntry'
  | 'announcement'
  | 'chargePresentation'
  | 'judgeQuestioning'
  | 'defendantReaction'
  | 'bailiffObservation'
  | 'defencePresentation'
  | 'bailiffDefenceReaction'
  | 'judgeRebuttal'
  | 'juryReaction'
  | 'verdictAnnouncement'
  | 'punishmentAnnouncement'
  | 'defendantFinalReaction'
  | 'courtClosing';

export type DefenceArchetype =
  | 'innocent'
  | 'blame-other'
  | 'blame-circumstance'
  | 'technical-philosophical'
  | 'overconfident'
  | 'nervous-admission'
  | 'absurd-creative'
  | 'custom-free-text';

export interface CastReactionCue {
  facialExpression?: FacialExpressionState;
  bodyBehaviour?: BodyAnimationState;
  eyeGaze?: EyeGazeDirection;
  poseVariant?: PuppetPoseVariant;
}

export interface DialogueTurn {
  id: string;
  templateId: string;
  speaker: CharacterId;
  speakerLabel: string;
  text: string;
  emotion: CharacterExpression;
  dialogueIntent: DialoguePerformanceIntent;
  voiceAssetId: string;
  voiceAssetPath: string;
  speechSource: 'fixed' | 'dynamic';
  canUsePrerecordedAudio: boolean;
  stageKey?: DialogueStageKey;
  variationBucket?: string;
  caseId?: string;
  sectionCode?: string;
  durationMs: number;
  reactionToOthers?: Partial<Record<CharacterId, CastReactionCue>>;
}

export interface DialogueSequence {
  sequenceId: string;
  step: CourtTrialStep;
  turns: DialogueTurn[];
}

export interface DialogueLineTemplate {
  id: string;
  text: string;
  emotion?: CharacterExpression;
  voiceAssetId: string;
  weight?: number;
  archetype?: DefenceArchetype;
}

export interface CategoryDialoguePack {
  announcerIntro: DialogueLineTemplate[];
  announcerCharge: DialogueLineTemplate[];
  judgeChargeQuestion: DialogueLineTemplate[];
  defendantChargeReaction: DialogueLineTemplate[];
  bailiffChargeComment: DialogueLineTemplate[];
  bailiffDefenceReactions: {
    maximumOutrage: DialogueLineTemplate[];
    philosophical: DialogueLineTemplate[];
    mildContempt: DialogueLineTemplate[];
  };
  defendantPleaLinesByDefenceId: Record<string, DialogueLineTemplate[]>;
  judgeRebuttalsByDefenceId: Record<string, DialogueLineTemplate[]>;
}

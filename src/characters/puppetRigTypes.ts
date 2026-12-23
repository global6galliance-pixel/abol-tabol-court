import { CharacterExpression, CharacterId } from './characterTypes';

export type FacialExpressionState =
  | 'NEUTRAL'
  | 'BLINK'
  | 'HAPPY'
  | 'ANGRY'
  | 'SHOCKED'
  | 'CONFUSED'
  | 'WORRIED'
  | 'SUSPICIOUS'
  | 'EMBARRASSED'
  | 'PLEADING';

export type BodyAnimationState =
  | 'IDLE'
  | 'BREATHING'
  | 'HEAD_TILT'
  | 'HEAD_TURN'
  | 'GESTURE'
  | 'NERVOUS'
  | 'SHOCKED'
  | 'CONFUSED'
  | 'PLEADING'
  | 'ANGRY';

export type EyeGazeDirection = 'center' | 'left' | 'right' | 'judge' | 'up';

export type PuppetPoseVariant =
  | 'default'
  | 'gavel-raise'
  | 'demand-hand'
  | 'disapprove-hand'
  | 'scroll-announce'
  | 'scroll-welcome'
  | 'point'
  | 'plead-hands'
  | 'explain-hands'
  | 'defeated'
  | 'turn-to-judge'
  | 'alert-stance'
  | 'chin-up'
  | 'facepalm';

/**
 * Clean future-ready interface for Phase 3 Bengali-English dialogue & voice events.
 * Decoupled from speech synthesis or audio playback.
 */
export type DialoguePerformanceIntent =
  | 'SPEAKING'
  | 'LISTENING'
  | 'REACTING'
  | 'SURPRISED'
  | 'ANGRY'
  | 'PLEADING';

/**
 * Reusable viseme-like mouth shapes ready for future speech lip-sync integration.
 */
export type MouthViseme =
  | 'rest'
  | 'ah'
  | 'oh'
  | 'ee'
  | 'mm'
  | 'oo'
  | 'smile'
  | 'frown';

export type AnimationTriggerState =
  | BodyAnimationState
  | FacialExpressionState
  | CharacterExpression;

export interface CharacterRigState {
  characterId: CharacterId;
  facialExpression: FacialExpressionState;
  bodyBehaviour: BodyAnimationState;
  eyeGaze: EyeGazeDirection;
  poseVariant: PuppetPoseVariant;
  mouthViseme: MouthViseme;
  dialogueIntent: DialoguePerformanceIntent;
  priority: number;
  isBlinking: boolean;
  triggerNonce: number;
  settleAfterMs: number | null;
}

export type SceneRigMap = Record<CharacterId, CharacterRigState>;

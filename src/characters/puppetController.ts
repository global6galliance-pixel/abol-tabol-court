import { DefenceOption } from '../engine/comedyEngine';
import { CourtTrialStep } from './characterLogic';
import { CharacterExpression, CharacterId } from './characterTypes';
import {
  AnimationTriggerState,
  BodyAnimationState,
  CharacterRigState,
  DialoguePerformanceIntent,
  EyeGazeDirection,
  FacialExpressionState,
  MouthViseme,
  PuppetPoseVariant,
  SceneRigMap,
} from './puppetRigTypes';

export interface BlinkCadenceSpec {
  minIntervalMs: number;
  maxIntervalMs: number;
  durationMs: number;
  initialOffsetMs: number;
}

export const CHARACTER_BLINK_CADENCES: Record<CharacterId, BlinkCadenceSpec> = {
  judge: {
    minIntervalMs: 3600,
    maxIntervalMs: 5400,
    durationMs: 145,
    initialOffsetMs: 700,
  },
  announcer: {
    minIntervalMs: 2800,
    maxIntervalMs: 4400,
    durationMs: 135,
    initialOffsetMs: 1450,
  },
  bailiff: {
    minIntervalMs: 3100,
    maxIntervalMs: 4900,
    durationMs: 140,
    initialOffsetMs: 2250,
  },
  defendant: {
    minIntervalMs: 1750,
    maxIntervalMs: 3100,
    durationMs: 125,
    initialOffsetMs: 420,
  },
};

export interface RigCommandOverrides {
  facialExpression?: FacialExpressionState;
  bodyBehaviour?: BodyAnimationState;
  eyeGaze?: EyeGazeDirection;
  poseVariant?: PuppetPoseVariant;
  mouthViseme?: MouthViseme;
  dialogueIntent?: DialoguePerformanceIntent;
  priority?: number;
  settleAfterMs?: number | null;
  force?: boolean;
}

export interface ResolvedAnimationSpec {
  facialExpression: FacialExpressionState;
  bodyBehaviour: BodyAnimationState;
  eyeGaze: EyeGazeDirection;
  poseVariant: PuppetPoseVariant;
  mouthViseme: MouthViseme;
  dialogueIntent: DialoguePerformanceIntent;
  priority: number;
  settleAfterMs: number | null;
}

export function getBodyBehaviourPriority(behaviour: BodyAnimationState): number {
  switch (behaviour) {
    case 'IDLE':
    case 'BREATHING':
      return 0;
    case 'HEAD_TILT':
    case 'HEAD_TURN':
      return 1;
    case 'GESTURE':
    case 'NERVOUS':
    case 'CONFUSED':
    case 'PLEADING':
      return 2;
    case 'SHOCKED':
    case 'ANGRY':
      return 3;
  }
}

export function resolveDefaultVisemeForExpression(
  facial: FacialExpressionState
): MouthViseme {
  switch (facial) {
    case 'HAPPY':
      return 'smile';
    case 'SHOCKED':
      return 'oh';
    case 'ANGRY':
      return 'ah';
    case 'WORRIED':
    case 'PLEADING':
      return 'frown';
    case 'SUSPICIOUS':
      return 'mm';
    case 'CONFUSED':
    case 'EMBARRASSED':
      return 'oo';
    case 'BLINK':
    case 'NEUTRAL':
    default:
      return 'rest';
  }
}

export function createInitialCharacterRig(
  characterId: CharacterId
): CharacterRigState {
  return {
    characterId,
    facialExpression: 'NEUTRAL',
    bodyBehaviour: 'BREATHING',
    eyeGaze: 'center',
    poseVariant: characterId === 'bailiff' ? 'alert-stance' : 'default',
    mouthViseme: 'rest',
    dialogueIntent: 'LISTENING',
    priority: 0,
    isBlinking: false,
    triggerNonce: 0,
    settleAfterMs: null,
  };
}

export function createInitialRigMap(): SceneRigMap {
  return {
    judge: createInitialCharacterRig('judge'),
    announcer: createInitialCharacterRig('announcer'),
    bailiff: createInitialCharacterRig('bailiff'),
    defendant: createInitialCharacterRig('defendant'),
  };
}

const CHARACTER_EXPRESSION_TO_TRIGGER: Record<
  CharacterExpression,
  { facial: FacialExpressionState; body: BodyAnimationState }
> = {
  neutral: { facial: 'NEUTRAL', body: 'BREATHING' },
  angry: { facial: 'ANGRY', body: 'ANGRY' },
  shocked: { facial: 'SHOCKED', body: 'SHOCKED' },
  amused: { facial: 'HAPPY', body: 'HEAD_TILT' },
  suspicious: { facial: 'SUSPICIOUS', body: 'HEAD_TILT' },
  facepalm: { facial: 'EMBARRASSED', body: 'HEAD_TILT' },
  announcing: { facial: 'HAPPY', body: 'GESTURE' },
  excited: { facial: 'HAPPY', body: 'GESTURE' },
  confused: { facial: 'CONFUSED', body: 'CONFUSED' },
  nervous: { facial: 'WORRIED', body: 'NERVOUS' },
  alert: { facial: 'NEUTRAL', body: 'HEAD_TURN' },
  pleading: { facial: 'PLEADING', body: 'PLEADING' },
  overconfident: { facial: 'HAPPY', body: 'HEAD_TILT' },
};

export function resolvePuppetAnimationCommand(
  characterId: CharacterId,
  state: AnimationTriggerState,
  overrides?: RigCommandOverrides
): ResolvedAnimationSpec {
  let facialExpression: FacialExpressionState = 'NEUTRAL';
  let bodyBehaviour: BodyAnimationState = 'BREATHING';
  let eyeGaze: EyeGazeDirection = 'center';
  let poseVariant: PuppetPoseVariant = 'default';
  let settleAfterMs: number | null = null;
  let dialogueIntent: DialoguePerformanceIntent = 'LISTENING';

  if (state in CHARACTER_EXPRESSION_TO_TRIGGER) {
    const mapped =
      CHARACTER_EXPRESSION_TO_TRIGGER[state as CharacterExpression];
    facialExpression = mapped.facial;
    bodyBehaviour = mapped.body;

    if (characterId === 'judge') {
      if (state === 'angry') {
        poseVariant = 'demand-hand';
        dialogueIntent = 'ANGRY';
      } else if (state === 'shocked') {
        poseVariant = 'gavel-raise';
        dialogueIntent = 'SURPRISED';
      } else if (state === 'facepalm') {
        poseVariant = 'facepalm';
        dialogueIntent = 'REACTING';
      } else if (state === 'suspicious') {
        poseVariant = 'disapprove-hand';
        eyeGaze = 'right';
        dialogueIntent = 'REACTING';
      } else if (state === 'amused') {
        poseVariant = 'disapprove-hand';
        dialogueIntent = 'REACTING';
      }
    } else if (characterId === 'announcer') {
      if (state === 'announcing') {
        poseVariant = 'scroll-announce';
        dialogueIntent = 'SPEAKING';
      } else if (state === 'excited') {
        poseVariant = 'point';
        dialogueIntent = 'SPEAKING';
      } else if (state === 'shocked') {
        poseVariant = 'scroll-announce';
        dialogueIntent = 'SURPRISED';
      }
    } else if (characterId === 'bailiff') {
      if (state === 'confused') {
        poseVariant = 'turn-to-judge';
        eyeGaze = 'judge';
        dialogueIntent = 'REACTING';
      } else if (state === 'nervous') {
        poseVariant = 'alert-stance';
        eyeGaze = 'left';
        dialogueIntent = 'REACTING';
      } else if (state === 'alert') {
        poseVariant = 'alert-stance';
        dialogueIntent = 'LISTENING';
      }
    } else if (characterId === 'defendant') {
      if (state === 'pleading') {
        poseVariant = 'plead-hands';
        dialogueIntent = 'PLEADING';
      } else if (state === 'overconfident') {
        poseVariant = 'chin-up';
        dialogueIntent = 'SPEAKING';
      } else if (state === 'nervous') {
        eyeGaze = 'left';
        dialogueIntent = 'REACTING';
      }
    }
  } else {
    switch (state) {
      case 'IDLE':
      case 'BREATHING':
      case 'NEUTRAL':
        facialExpression = 'NEUTRAL';
        bodyBehaviour = state === 'IDLE' ? 'IDLE' : 'BREATHING';
        poseVariant = characterId === 'bailiff' ? 'alert-stance' : 'default';
        dialogueIntent = 'LISTENING';
        break;
      case 'BLINK':
        facialExpression = 'BLINK';
        bodyBehaviour = 'BREATHING';
        settleAfterMs = 180;
        dialogueIntent = 'LISTENING';
        break;
      case 'HAPPY':
        facialExpression = 'HAPPY';
        bodyBehaviour = 'GESTURE';
        poseVariant =
          characterId === 'defendant'
            ? 'chin-up'
            : characterId === 'announcer'
            ? 'scroll-announce'
            : 'default';
        dialogueIntent = 'REACTING';
        break;
      case 'ANGRY':
        facialExpression = 'ANGRY';
        bodyBehaviour = 'ANGRY';
        poseVariant = characterId === 'judge' ? 'demand-hand' : 'default';
        settleAfterMs = 1450;
        dialogueIntent = 'ANGRY';
        break;
      case 'SHOCKED':
        facialExpression = 'SHOCKED';
        bodyBehaviour = 'SHOCKED';
        poseVariant = characterId === 'judge' ? 'gavel-raise' : 'default';
        settleAfterMs = 1550;
        dialogueIntent = 'SURPRISED';
        break;
      case 'CONFUSED':
        facialExpression = 'CONFUSED';
        bodyBehaviour = 'CONFUSED';
        eyeGaze = characterId === 'bailiff' ? 'judge' : 'left';
        poseVariant = characterId === 'bailiff' ? 'turn-to-judge' : 'default';
        settleAfterMs = 1500;
        dialogueIntent = 'REACTING';
        break;
      case 'WORRIED':
      case 'NERVOUS':
        facialExpression = 'WORRIED';
        bodyBehaviour = 'NERVOUS';
        eyeGaze = 'left';
        settleAfterMs = 1450;
        dialogueIntent = 'REACTING';
        break;
      case 'SUSPICIOUS':
      case 'HEAD_TILT':
        facialExpression = 'SUSPICIOUS';
        bodyBehaviour = 'HEAD_TILT';
        eyeGaze = 'right';
        poseVariant =
          characterId === 'judge' ? 'disapprove-hand' : 'default';
        settleAfterMs = 1400;
        dialogueIntent = 'REACTING';
        break;
      case 'HEAD_TURN':
        facialExpression = 'NEUTRAL';
        bodyBehaviour = 'HEAD_TURN';
        eyeGaze = characterId === 'bailiff' ? 'judge' : 'left';
        settleAfterMs = 1250;
        dialogueIntent = 'LISTENING';
        break;
      case 'GESTURE':
        facialExpression = characterId === 'announcer' ? 'HAPPY' : 'NEUTRAL';
        bodyBehaviour = 'GESTURE';
        poseVariant =
          characterId === 'announcer'
            ? 'scroll-announce'
            : characterId === 'judge'
            ? 'gavel-raise'
            : characterId === 'defendant'
            ? 'explain-hands'
            : 'default';
        settleAfterMs = 1300;
        dialogueIntent = 'SPEAKING';
        break;
      case 'EMBARRASSED':
        facialExpression = 'EMBARRASSED';
        bodyBehaviour = 'HEAD_TILT';
        poseVariant =
          characterId === 'defendant'
            ? 'defeated'
            : characterId === 'judge'
            ? 'facepalm'
            : 'default';
        eyeGaze = 'left';
        settleAfterMs = 1550;
        dialogueIntent = 'REACTING';
        break;
      case 'PLEADING':
        facialExpression = 'PLEADING';
        bodyBehaviour = 'PLEADING';
        poseVariant = characterId === 'defendant' ? 'plead-hands' : 'default';
        settleAfterMs = 1500;
        dialogueIntent = 'PLEADING';
        break;
    }
  }

  const finalFacial = overrides?.facialExpression ?? facialExpression;
  const finalBody = overrides?.bodyBehaviour ?? bodyBehaviour;
  const finalPriority =
    overrides?.priority ?? getBodyBehaviourPriority(finalBody);

  return {
    facialExpression: finalFacial,
    bodyBehaviour: finalBody,
    eyeGaze: overrides?.eyeGaze ?? eyeGaze,
    poseVariant: overrides?.poseVariant ?? poseVariant,
    mouthViseme:
      overrides?.mouthViseme ?? resolveDefaultVisemeForExpression(finalFacial),
    dialogueIntent: overrides?.dialogueIntent ?? dialogueIntent,
    priority: finalPriority,
    settleAfterMs:
      overrides && 'settleAfterMs' in overrides
        ? overrides.settleAfterMs ?? null
        : settleAfterMs,
  };
}

/**
 * Clean dialogue-event bridge prepared for Phase 3 Bengali-English blended dialogue.
 * Maps high-level performance intents to viseme-capable puppet rig commands.
 */
export function resolveDialogueEventCommand(
  characterId: CharacterId,
  intent: DialoguePerformanceIntent,
  overrides?: RigCommandOverrides
): ResolvedAnimationSpec {
  switch (intent) {
    case 'SPEAKING':
      return resolvePuppetAnimationCommand(characterId, 'GESTURE', {
        facialExpression:
          characterId === 'judge'
            ? 'SUSPICIOUS'
            : characterId === 'defendant'
            ? 'WORRIED'
            : 'HAPPY',
        mouthViseme: overrides?.mouthViseme ?? 'ah',
        dialogueIntent: 'SPEAKING',
        poseVariant:
          characterId === 'announcer'
            ? 'scroll-announce'
            : characterId === 'defendant'
            ? 'explain-hands'
            : characterId === 'judge'
            ? 'disapprove-hand'
            : 'alert-stance',
        priority: 2,
        settleAfterMs: 1200,
        ...overrides,
      });

    case 'LISTENING':
      return resolvePuppetAnimationCommand(characterId, 'BREATHING', {
        facialExpression:
          characterId === 'judge' ? 'SUSPICIOUS' : 'NEUTRAL',
        eyeGaze: characterId === 'bailiff' ? 'judge' : 'center',
        mouthViseme: 'rest',
        dialogueIntent: 'LISTENING',
        poseVariant: characterId === 'bailiff' ? 'alert-stance' : 'default',
        priority: 1,
        settleAfterMs: null,
        ...overrides,
      });

    case 'SURPRISED':
      return resolvePuppetAnimationCommand(characterId, 'SHOCKED', {
        mouthViseme: overrides?.mouthViseme ?? 'oh',
        dialogueIntent: 'SURPRISED',
        priority: 3,
        ...overrides,
      });

    case 'ANGRY':
      return resolvePuppetAnimationCommand(characterId, 'ANGRY', {
        mouthViseme: overrides?.mouthViseme ?? 'ah',
        dialogueIntent: 'ANGRY',
        priority: 3,
        ...overrides,
      });

    case 'PLEADING':
      return resolvePuppetAnimationCommand(characterId, 'PLEADING', {
        mouthViseme: overrides?.mouthViseme ?? 'frown',
        dialogueIntent: 'PLEADING',
        poseVariant:
          characterId === 'defendant' ? 'plead-hands' : 'default',
        priority: 2,
        ...overrides,
      });

    case 'REACTING':
    default:
      return resolvePuppetAnimationCommand(
        characterId,
        characterId === 'bailiff' ? 'CONFUSED' : 'HEAD_TILT',
        {
          mouthViseme: overrides?.mouthViseme ?? 'oo',
          dialogueIntent: 'REACTING',
          priority: 2,
          ...overrides,
        }
      );
  }
}

export function setCharacterAnimationInMap(
  current: SceneRigMap,
  characterId: CharacterId,
  state: AnimationTriggerState,
  overrides?: RigCommandOverrides
): SceneRigMap {
  const prev = current[characterId];
  const resolved = resolvePuppetAnimationCommand(characterId, state, overrides);

  // Respect animation priority: low-priority idle/listening updates should not clobber
  // an active strong reaction before it settles unless forced.
  const hasUnsettledReaction =
    prev.settleAfterMs !== null && prev.priority >= 2;
  if (hasUnsettledReaction && resolved.priority < prev.priority && !overrides?.force) {
    return current;
  }

  return {
    ...current,
    [characterId]: {
      ...prev,
      facialExpression: resolved.facialExpression,
      bodyBehaviour: resolved.bodyBehaviour,
      eyeGaze: resolved.eyeGaze,
      poseVariant: resolved.poseVariant,
      mouthViseme: resolved.mouthViseme,
      dialogueIntent: resolved.dialogueIntent,
      priority: resolved.priority,
      triggerNonce: prev.triggerNonce + 1,
      settleAfterMs: resolved.settleAfterMs,
    },
  };
}

export function setCharacterDialogueEventInMap(
  current: SceneRigMap,
  characterId: CharacterId,
  intent: DialoguePerformanceIntent,
  overrides?: RigCommandOverrides
): SceneRigMap {
  const prev = current[characterId];
  const resolved = resolveDialogueEventCommand(characterId, intent, overrides);

  const hasUnsettledReaction =
    prev.settleAfterMs !== null && prev.priority >= 2;
  if (hasUnsettledReaction && resolved.priority < prev.priority && !overrides?.force) {
    return current;
  }

  return {
    ...current,
    [characterId]: {
      ...prev,
      facialExpression: resolved.facialExpression,
      bodyBehaviour: resolved.bodyBehaviour,
      eyeGaze: resolved.eyeGaze,
      poseVariant: resolved.poseVariant,
      mouthViseme: resolved.mouthViseme,
      dialogueIntent: resolved.dialogueIntent,
      priority: resolved.priority,
      triggerNonce: prev.triggerNonce + 1,
      settleAfterMs: resolved.settleAfterMs,
    },
  };
}

export function settleCharacterBodyToIdle(
  current: SceneRigMap,
  characterId: CharacterId
): SceneRigMap {
  const prev = current[characterId];
  const restingPose: PuppetPoseVariant =
    characterId === 'bailiff'
      ? 'alert-stance'
      : prev.poseVariant === 'gavel-raise' ||
        prev.poseVariant === 'demand-hand' ||
        prev.poseVariant === 'point' ||
        prev.poseVariant === 'explain-hands'
      ? 'default'
      : prev.poseVariant;

  return {
    ...current,
    [characterId]: {
      ...prev,
      bodyBehaviour: characterId === 'bailiff' ? 'IDLE' : 'BREATHING',
      eyeGaze: 'center',
      poseVariant: restingPose,
      mouthViseme: 'rest',
      dialogueIntent: 'LISTENING',
      priority: 0,
      settleAfterMs: null,
    },
  };
}

export function setCharacterMouthVisemeInMap(
  current: SceneRigMap,
  characterId: CharacterId,
  mouthViseme: MouthViseme
): SceneRigMap {
  const prev = current[characterId];
  if (prev.mouthViseme === mouthViseme) return current;
  return {
    ...current,
    [characterId]: {
      ...prev,
      mouthViseme,
    },
  };
}

export function settleCharacterSpeakingInMap(
  current: SceneRigMap,
  characterId: CharacterId
): SceneRigMap {
  const prev = current[characterId];
  const restingPose: PuppetPoseVariant =
    characterId === 'bailiff'
      ? 'alert-stance'
      : prev.poseVariant === 'gavel-raise' ||
        prev.poseVariant === 'demand-hand' ||
        prev.poseVariant === 'point' ||
        prev.poseVariant === 'explain-hands' ||
        prev.poseVariant === 'disapprove-hand' ||
        prev.poseVariant === 'scroll-announce'
      ? 'default'
      : prev.poseVariant;
  const idleBody: BodyAnimationState =
    characterId === 'bailiff' ? 'IDLE' : 'BREATHING';

  if (
    prev.bodyBehaviour === idleBody &&
    prev.poseVariant === restingPose &&
    prev.mouthViseme === 'rest' &&
    prev.dialogueIntent === 'LISTENING' &&
    prev.priority === 0 &&
    prev.settleAfterMs === null
  ) {
    return current;
  }

  return {
    ...current,
    [characterId]: {
      ...prev,
      bodyBehaviour: idleBody,
      poseVariant: restingPose,
      mouthViseme: 'rest',
      dialogueIntent: 'LISTENING',
      priority: 0,
      settleAfterMs: null,
    },
  };
}

export function settleAllSpeakingInMap(
  current: SceneRigMap,
  exceptCharacterId?: CharacterId
): SceneRigMap {
  let next = current;
  const ids: CharacterId[] = ['judge', 'announcer', 'bailiff', 'defendant'];
  for (const id of ids) {
    if (id === exceptCharacterId) continue;
    const state = next[id];
    if (
      state.dialogueIntent !== 'LISTENING' ||
      state.mouthViseme !== 'rest' ||
      state.bodyBehaviour === 'GESTURE' ||
      state.bodyBehaviour === 'ANGRY' ||
      state.bodyBehaviour === 'PLEADING'
    ) {
      next = settleCharacterSpeakingInMap(next, id);
    }
  }
  return next;
}

export function resolveRigMapForTrialEvent(params: {
  step: CourtTrialStep;
  selectedDefence?: DefenceOption | null;
  juryMajority?: string;
  baseMap?: SceneRigMap;
}): SceneRigMap {
  const { step, selectedDefence, juryMajority, baseMap } = params;
  let next = baseMap ?? createInitialRigMap();

  switch (step) {
    case 'TITLE_MENU':
      next = setCharacterAnimationInMap(next, 'judge', 'BREATHING', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'default',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'announcer', 'BREATHING', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'scroll-welcome',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'bailiff', 'IDLE', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'alert-stance',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'defendant', 'BREATHING', {
        facialExpression: 'WORRIED',
        poseVariant: 'default',
        settleAfterMs: null,
        force: true,
      });
      return next;

    case 'REGISTER_CRIME':
      next = setCharacterAnimationInMap(next, 'announcer', 'GESTURE', {
        facialExpression: 'HAPPY',
        poseVariant: 'scroll-welcome',
        dialogueIntent: 'SPEAKING',
        mouthViseme: 'smile',
        settleAfterMs: 1200,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'judge', 'BREATHING', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'default',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'bailiff', 'IDLE', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'alert-stance',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'defendant', 'NERVOUS', {
        facialExpression: 'WORRIED',
        poseVariant: 'default',
        eyeGaze: 'left',
        settleAfterMs: 1100,
        force: true,
      });
      return next;

    case 'ANNOUNCEMENT':
      next = setCharacterAnimationInMap(next, 'announcer', 'GESTURE', {
        facialExpression: 'HAPPY',
        poseVariant: 'scroll-announce',
        dialogueIntent: 'SPEAKING',
        mouthViseme: 'ah',
        settleAfterMs: 1500,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'judge', 'SHOCKED', {
        facialExpression: 'SHOCKED',
        poseVariant: 'gavel-raise',
        dialogueIntent: 'SURPRISED',
        settleAfterMs: 1700,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'bailiff', 'CONFUSED', {
        facialExpression: 'CONFUSED',
        eyeGaze: 'judge',
        poseVariant: 'turn-to-judge',
        settleAfterMs: 1600,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'defendant', 'SHOCKED', {
        facialExpression: 'SHOCKED',
        poseVariant: 'default',
        settleAfterMs: 1550,
        force: true,
      });
      return next;

    case 'CHARGES':
      next = setCharacterAnimationInMap(next, 'judge', 'HEAD_TILT', {
        facialExpression: 'SUSPICIOUS',
        poseVariant: 'disapprove-hand',
        eyeGaze: 'right',
        settleAfterMs: 1450,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'announcer', 'GESTURE', {
        facialExpression: 'HAPPY',
        poseVariant: 'point',
        mouthViseme: 'ah',
        settleAfterMs: 1350,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'bailiff', 'CONFUSED', {
        facialExpression: 'CONFUSED',
        eyeGaze: 'judge',
        poseVariant: 'turn-to-judge',
        settleAfterMs: 1500,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'defendant', 'PLEADING', {
        facialExpression: 'PLEADING',
        poseVariant: 'plead-hands',
        settleAfterMs: 1450,
        force: true,
      });
      return next;

    case 'DEFENCE':
      if (!selectedDefence) {
        next = setCharacterAnimationInMap(next, 'judge', 'HEAD_TILT', {
          facialExpression: 'SUSPICIOUS',
          poseVariant: 'default',
          eyeGaze: 'right',
          settleAfterMs: null,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'announcer', 'BREATHING', {
          facialExpression: 'NEUTRAL',
          poseVariant: 'scroll-welcome',
          settleAfterMs: null,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'bailiff', 'NERVOUS', {
          facialExpression: 'WORRIED',
          eyeGaze: 'left',
          poseVariant: 'alert-stance',
          settleAfterMs: 1100,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'defendant', 'PLEADING', {
          facialExpression: 'PLEADING',
          poseVariant: 'plead-hands',
          settleAfterMs: 1300,
          force: true,
        });
        return next;
      }

      if (selectedDefence.aggravationLevel === 'Maximum Outrage') {
        next = setCharacterAnimationInMap(next, 'judge', 'ANGRY', {
          facialExpression: 'ANGRY',
          poseVariant: 'demand-hand',
          dialogueIntent: 'ANGRY',
          settleAfterMs: 1650,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'defendant', 'NERVOUS', {
          facialExpression: 'WORRIED',
          poseVariant: 'plead-hands',
          eyeGaze: 'left',
          settleAfterMs: 1500,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'bailiff', 'HEAD_TURN', {
          facialExpression: 'SHOCKED',
          eyeGaze: 'judge',
          poseVariant: 'alert-stance',
          settleAfterMs: 1400,
          force: true,
        });
      } else if (
        selectedDefence.aggravationLevel === 'Suspiciously Philosophical'
      ) {
        next = setCharacterAnimationInMap(next, 'judge', 'HEAD_TILT', {
          facialExpression: 'SUSPICIOUS',
          poseVariant: 'disapprove-hand',
          eyeGaze: 'right',
          settleAfterMs: 1500,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'defendant', 'HAPPY', {
          facialExpression: 'HAPPY',
          poseVariant: 'chin-up',
          settleAfterMs: 1350,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'bailiff', 'CONFUSED', {
          facialExpression: 'CONFUSED',
          eyeGaze: 'judge',
          poseVariant: 'turn-to-judge',
          settleAfterMs: 1500,
          force: true,
        });
      } else {
        next = setCharacterAnimationInMap(next, 'judge', 'CONFUSED', {
          facialExpression: 'EMBARRASSED',
          poseVariant: 'facepalm',
          settleAfterMs: 1550,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'defendant', 'PLEADING', {
          facialExpression: 'PLEADING',
          poseVariant: 'explain-hands',
          settleAfterMs: 1450,
          force: true,
        });
        next = setCharacterAnimationInMap(next, 'bailiff', 'CONFUSED', {
          facialExpression: 'CONFUSED',
          eyeGaze: 'left',
          poseVariant: 'turn-to-judge',
          settleAfterMs: 1400,
          force: true,
        });
      }

      next = setCharacterAnimationInMap(next, 'announcer', 'SHOCKED', {
        facialExpression: 'SHOCKED',
        poseVariant: 'scroll-announce',
        settleAfterMs: 1350,
        force: true,
      });
      return next;

    case 'VERDICT':
    case 'CERTIFICATE':
    default:
      next = setCharacterAnimationInMap(
        next,
        'judge',
        juryMajority === 'Mercy Requested' ? 'HAPPY' : 'ANGRY',
        {
          facialExpression:
            juryMajority === 'Mercy Requested' ? 'HAPPY' : 'ANGRY',
          poseVariant:
            juryMajority === 'Mercy Requested' ? 'disapprove-hand' : 'gavel-raise',
          settleAfterMs: null,
          force: true,
        }
      );
      next = setCharacterAnimationInMap(next, 'announcer', 'BREATHING', {
        facialExpression: 'HAPPY',
        poseVariant: 'scroll-announce',
        mouthViseme: 'smile',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'bailiff', 'IDLE', {
        facialExpression: 'NEUTRAL',
        poseVariant: 'alert-stance',
        settleAfterMs: null,
        force: true,
      });
      next = setCharacterAnimationInMap(next, 'defendant', 'HEAD_TILT', {
        facialExpression: 'EMBARRASSED',
        poseVariant: 'defeated',
        eyeGaze: 'left',
        settleAfterMs: null,
        force: true,
      });
      return next;
  }
}

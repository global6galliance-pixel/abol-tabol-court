import {
  CompletedCaseRecord,
  DefenceOption,
  GeneratedTrialCase,
} from '../engine/comedyEngine';
import { COURT_CHARACTERS } from './characterRegistry';
import {
  CharacterExpression,
  CharacterId,
  CharacterStageState,
  ExpressionAssetSpec,
} from './characterTypes';

export type CourtTrialStep =
  | 'TITLE_MENU'
  | 'REGISTER_CRIME'
  | 'ANNOUNCEMENT'
  | 'CHARGES'
  | 'DEFENCE'
  | 'VERDICT'
  | 'CERTIFICATE';

export function resolveCharacterExpressionSpec(
  characterId: CharacterId,
  expression: CharacterExpression
): ExpressionAssetSpec {
  const character = COURT_CHARACTERS[characterId];
  return character.expressions[expression] ?? character.expressions.neutral;
}

export interface SceneCharacterEnsemble {
  judge: CharacterStageState;
  announcer: CharacterStageState;
  bailiff: CharacterStageState;
  defendant: CharacterStageState;
  activeSpeaker: CharacterId;
}

export function resolveSceneCharacters(params: {
  step: CourtTrialStep;
  defendantName?: string;
  activeCase?: GeneratedTrialCase | null;
  selectedDefence?: DefenceOption | null;
  finalRecord?: CompletedCaseRecord | null;
}): SceneCharacterEnsemble {
  const { step, defendantName, activeCase, selectedDefence, finalRecord } = params;
  const accusedLabel =
    finalRecord?.defendantName ||
    activeCase?.defendantName ||
    defendantName?.trim() ||
    'The Accused Citizen';

  switch (step) {
    case 'TITLE_MENU':
      return {
        activeSpeaker: 'judge',
        judge: {
          characterId: 'judge',
          expression: 'neutral',
          isSpeaking: true,
          dialogue:
            'Court is now in session! Confess any harmless habit and watch the Royal Bench blow it out of proportion.',
        },
        announcer: {
          characterId: 'announcer',
          expression: 'announcing',
          dialogue: 'Hear ye! Scrolls unrolled and inkwells freshly stirred!',
        },
        bailiff: {
          characterId: 'bailiff',
          expression: 'alert',
          dialogue: 'Standing guard at the royal pillars, Your Honour!',
        },
        defendant: {
          characterId: 'defendant',
          expression: 'nervous',
          displayName: accusedLabel,
          dialogue: 'Surely sleeping till noon is not a felony… right?',
        },
      };

    case 'REGISTER_CRIME':
      return {
        activeSpeaker: 'judge',
        judge: {
          characterId: 'judge',
          expression: 'suspicious',
          isSpeaking: true,
          dialogue:
            'State your name and confess your everyday deed—my spectacles miss nothing.',
        },
        announcer: {
          characterId: 'announcer',
          expression: 'neutral',
          dialogue: 'Scroll ready to record the confession.',
        },
        bailiff: {
          characterId: 'bailiff',
          expression: 'neutral',
          dialogue: 'Keep both hands visible at the dock, citizen.',
        },
        defendant: {
          characterId: 'defendant',
          expression: 'neutral',
          displayName: accusedLabel,
          dialogue: 'It was completely ordinary, I promise!',
        },
      };

    case 'ANNOUNCEMENT':
      return {
        activeSpeaker: 'announcer',
        judge: {
          characterId: 'judge',
          expression: 'shocked',
          dialogue: 'Preposterous! Arrest the pillows and summon the Law Book!',
        },
        announcer: {
          characterId: 'announcer',
          expression: 'announcing',
          isSpeaking: true,
          dialogue: `Hear ye! Breaking Royal Bulletin for ${accusedLabel}!`,
        },
        bailiff: {
          characterId: 'bailiff',
          expression: 'alert',
          dialogue: 'Order! Order in the Supreme Court of Nonsense!',
        },
        defendant: {
          characterId: 'defendant',
          expression: 'shocked',
          displayName: accusedLabel,
          dialogue: 'Wait—how did that become a national scandal?!',
        },
      };

    case 'CHARGES':
      return {
        activeSpeaker: 'judge',
        judge: {
          characterId: 'judge',
          expression: 'suspicious',
          isSpeaking: true,
          dialogue: `Explain yourself under ${activeCase?.sectionCode ?? 'Royal Statute'}, ${accusedLabel}!`,
        },
        announcer: {
          characterId: 'announcer',
          expression: 'excited',
          dialogue: `Invoking ${activeCase?.sectionCode ?? 'the Statute'}!`,
        },
        bailiff: {
          characterId: 'bailiff',
          expression: 'confused',
          dialogue: 'Wait… is that really an actual law in the book?',
        },
        defendant: {
          characterId: 'defendant',
          expression: 'pleading',
          displayName: accusedLabel,
          dialogue: 'Your Honour, please hear my side of the story!',
        },
      };

    case 'DEFENCE': {
      if (!selectedDefence) {
        return {
          activeSpeaker: 'defendant',
          judge: {
            characterId: 'judge',
            expression: 'suspicious',
            dialogue: `I am listening, ${accusedLabel}. Choose your defence carefully.`,
          },
          announcer: {
            characterId: 'announcer',
            expression: 'neutral',
            dialogue: 'Awaiting the defendant’s plea.',
          },
          bailiff: {
            characterId: 'bailiff',
            expression: 'nervous',
            dialogue: 'I hope the excuse isn’t too outrageous…',
          },
          defendant: {
            characterId: 'defendant',
            expression: 'pleading',
            isSpeaking: true,
            displayName: accusedLabel,
            dialogue: 'Which excuse will survive Justice Hojoborolo’s cross-examination?',
          },
        };
      }

      const judgeExpr: CharacterExpression =
        selectedDefence.aggravationLevel === 'Maximum Outrage'
          ? 'angry'
          : selectedDefence.aggravationLevel === 'Suspiciously Philosophical'
          ? 'suspicious'
          : 'facepalm';

      const defendantExpr: CharacterExpression =
        selectedDefence.aggravationLevel === 'Suspiciously Philosophical'
          ? 'overconfident'
          : selectedDefence.aggravationLevel === 'Mild Contempt'
          ? 'pleading'
          : 'nervous';

      return {
        activeSpeaker: 'judge',
        judge: {
          characterId: 'judge',
          expression: judgeExpr,
          isSpeaking: true,
          dialogue: selectedDefence.judgeReaction,
        },
        announcer: {
          characterId: 'announcer',
          expression: 'shocked',
          dialogue: `The Bench responds with ${selectedDefence.aggravationLevel}!`,
        },
        bailiff: {
          characterId: 'bailiff',
          expression:
            selectedDefence.aggravationLevel === 'Maximum Outrage'
              ? 'alert'
              : 'confused',
          dialogue: 'Should I fetch extra handcuffs or ginger cha, Your Honour?',
        },
        defendant: {
          characterId: 'defendant',
          expression: defendantExpr,
          displayName: accusedLabel,
          dialogue: selectedDefence.argument,
        },
      };
    }

    case 'VERDICT':
    case 'CERTIFICATE':
    default:
      return {
        activeSpeaker: 'judge',
        judge: {
          characterId: 'judge',
          expression:
            finalRecord?.juryMajority === 'Mercy Requested' ? 'amused' : 'angry',
          isSpeaking: true,
          dialogue: finalRecord
            ? `${finalRecord.verdictTitle}! Sentence: ${finalRecord.punishment}`
            : 'The Bench has spoken!',
        },
        announcer: {
          characterId: 'announcer',
          expression: 'excited',
          dialogue: 'Sealed in wax and inscribed in the Hall of Shame!',
        },
        bailiff: {
          characterId: 'bailiff',
          expression: 'alert',
          dialogue: 'Escorting the convicted citizen to royal community service!',
        },
        defendant: {
          characterId: 'defendant',
          expression: 'shocked',
          displayName: accusedLabel,
          dialogue: 'Guilty?! Even with my airtight logic?!',
        },
      };
  }
}

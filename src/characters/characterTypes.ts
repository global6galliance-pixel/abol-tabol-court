export type CharacterId = 'judge' | 'announcer' | 'bailiff' | 'defendant';

export type JudgeExpression =
  | 'neutral'
  | 'angry'
  | 'shocked'
  | 'amused'
  | 'suspicious'
  | 'facepalm';

export type AnnouncerExpression =
  | 'neutral'
  | 'announcing'
  | 'excited'
  | 'shocked';

export type BailiffExpression =
  | 'neutral'
  | 'confused'
  | 'nervous'
  | 'alert';

export type DefendantExpression =
  | 'neutral'
  | 'nervous'
  | 'pleading'
  | 'shocked'
  | 'overconfident';

export type CharacterExpression =
  | JudgeExpression
  | AnnouncerExpression
  | BailiffExpression
  | DefendantExpression;

export type ComicCueType =
  | 'none'
  | 'anger'
  | 'shock'
  | 'amused'
  | 'suspicious'
  | 'facepalm'
  | 'announce'
  | 'excited'
  | 'confused'
  | 'nervous'
  | 'alert'
  | 'pleading'
  | 'overconfident';

export interface ExpressionAssetSpec {
  key: CharacterExpression;
  label: string;
  assetPath: string;
  hasDedicatedArtwork: boolean;
  comicCue: ComicCueType;
  postureHint: string;
}

export interface CourtCharacterDefinition {
  id: CharacterId;
  name: string;
  role: string;
  bengaliHonorific: string;
  personality: string;
  stagePosition: 'center-bench' | 'left-entrance' | 'right-guard' | 'front-dock';
  visualTrait: string;
  expressionOrder: CharacterExpression[];
  expressions: Record<string, ExpressionAssetSpec>;
}

export interface CharacterStageState {
  characterId: CharacterId;
  expression: CharacterExpression;
  dialogue?: string;
  isSpeaking?: boolean;
  displayName?: string;
}

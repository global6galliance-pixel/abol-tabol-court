import React from 'react';
import { CharacterRigState } from '../../../characters/puppetRigTypes';
import { AnnouncerPuppetRig } from './AnnouncerPuppetRig';
import { BailiffPuppetRig } from './BailiffPuppetRig';
import { DefendantPuppetRig } from './DefendantPuppetRig';
import { JudgePuppetRig } from './JudgePuppetRig';

interface CourtPuppetRigProps {
  rigState: CharacterRigState;
  isPaused?: boolean;
}

export const CourtPuppetRig: React.FC<CourtPuppetRigProps> = ({
  rigState,
  isPaused = false,
}) => {
  return (
    <div
      className={`w-full h-full relative ${isPaused ? 'rig-paused' : ''}`}
      data-rig-character={rigState.characterId}
      data-facial-expression={rigState.facialExpression}
      data-body-behaviour={rigState.bodyBehaviour}
      data-pose-variant={rigState.poseVariant}
      data-eye-gaze={rigState.eyeGaze}
      data-mouth-viseme={rigState.mouthViseme}
      data-dialogue-intent={rigState.dialogueIntent}
      data-rig-priority={rigState.priority}
      data-blinking={rigState.isBlinking ? 'true' : 'false'}
      data-rig-paused={isPaused ? 'true' : 'false'}
    >
      {rigState.characterId === 'judge' && (
        <JudgePuppetRig rigState={rigState} />
      )}
      {rigState.characterId === 'announcer' && (
        <AnnouncerPuppetRig rigState={rigState} />
      )}
      {rigState.characterId === 'bailiff' && (
        <BailiffPuppetRig rigState={rigState} />
      )}
      {rigState.characterId === 'defendant' && (
        <DefendantPuppetRig rigState={rigState} />
      )}
    </div>
  );
};

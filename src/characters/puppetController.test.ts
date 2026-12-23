import test from 'node:test';
import assert from 'node:assert/strict';
import { generateTrialCase } from '../engine/comedyEngine';
import {
  CHARACTER_BLINK_CADENCES,
  createInitialRigMap,
  resolveDialogueEventCommand,
  resolvePuppetAnimationCommand,
  resolveRigMapForTrialEvent,
  setCharacterAnimationInMap,
  setCharacterDialogueEventInMap,
  settleAllSpeakingInMap,
  settleCharacterBodyToIdle,
  settleCharacterSpeakingInMap,
} from './puppetController';
import {
  DialoguePerformanceIntent,
  FacialExpressionState,
} from './puppetRigTypes';

test('setCharacterAnimationInMap supports direct setCharacterAnimation("judge", "SHOCKED") style control', () => {
  const initial = createInitialRigMap();
  assert.equal(initial.judge.facialExpression, 'NEUTRAL');
  assert.equal(initial.judge.bodyBehaviour, 'BREATHING');
  assert.equal(initial.judge.mouthViseme, 'rest');

  const shocked = setCharacterAnimationInMap(initial, 'judge', 'SHOCKED');
  assert.equal(shocked.judge.facialExpression, 'SHOCKED');
  assert.equal(shocked.judge.bodyBehaviour, 'SHOCKED');
  assert.equal(shocked.judge.poseVariant, 'gavel-raise');
  assert.equal(shocked.judge.mouthViseme, 'oh');
  assert.equal(shocked.judge.priority, 3);
  assert.equal(shocked.judge.triggerNonce, 1);
  assert.ok((shocked.judge.settleAfterMs ?? 0) > 0);

  const settled = settleCharacterBodyToIdle(shocked, 'judge');
  assert.equal(settled.judge.bodyBehaviour, 'BREATHING');
  assert.equal(settled.judge.poseVariant, 'default');
  assert.equal(settled.judge.priority, 0);
  assert.equal(settled.judge.settleAfterMs, null);
});

test('animation priority prevents low-priority idle updates from clobbering active strong reactions unless forced', () => {
  const initial = createInitialRigMap();
  const shocked = setCharacterAnimationInMap(initial, 'judge', 'SHOCKED');
  assert.equal(shocked.judge.bodyBehaviour, 'SHOCKED');

  // Unforced low-priority idle should be ignored while strong reaction is active
  const ignoredIdle = setCharacterAnimationInMap(shocked, 'judge', 'BREATHING');
  assert.equal(ignoredIdle.judge.bodyBehaviour, 'SHOCKED');

  // Forced idle reset or higher/equal priority reaction overrides cleanly
  const forcedIdle = setCharacterAnimationInMap(shocked, 'judge', 'BREATHING', {
    force: true,
  });
  assert.equal(forcedIdle.judge.bodyBehaviour, 'BREATHING');
});

test('all 10 facial expression states resolve cleanly without invalid states', () => {
  const allExpressions: FacialExpressionState[] = [
    'NEUTRAL',
    'BLINK',
    'HAPPY',
    'ANGRY',
    'SHOCKED',
    'CONFUSED',
    'WORRIED',
    'SUSPICIOUS',
    'EMBARRASSED',
    'PLEADING',
  ];

  for (const expr of allExpressions) {
    const resolved = resolvePuppetAnimationCommand('defendant', expr);
    assert.equal(resolved.facialExpression, expr);
    assert.ok(resolved.mouthViseme.length > 0);
  }
});

test('resolveDialogueEventCommand supports all future dialogue performance intents with visemes', () => {
  const intents: DialoguePerformanceIntent[] = [
    'SPEAKING',
    'LISTENING',
    'REACTING',
    'SURPRISED',
    'ANGRY',
    'PLEADING',
  ];

  let map = createInitialRigMap();
  for (const intent of intents) {
    const resolved = resolveDialogueEventCommand('announcer', intent);
    assert.equal(resolved.dialogueIntent, intent);
    assert.ok(resolved.mouthViseme.length > 0);
    map = setCharacterDialogueEventInMap(map, 'announcer', intent, {
      force: true,
    });
    assert.equal(map.announcer.dialogueIntent, intent);
  }
});

test('blink cadences are staggered and asynchronous across all 4 characters', () => {
  const offsets = new Set([
    CHARACTER_BLINK_CADENCES.judge.initialOffsetMs,
    CHARACTER_BLINK_CADENCES.announcer.initialOffsetMs,
    CHARACTER_BLINK_CADENCES.bailiff.initialOffsetMs,
    CHARACTER_BLINK_CADENCES.defendant.initialOffsetMs,
  ]);
  assert.equal(offsets.size, 4);
  assert.ok(
    CHARACTER_BLINK_CADENCES.defendant.minIntervalMs <
      CHARACTER_BLINK_CADENCES.judge.minIntervalMs
  );
});

test('resolveRigMapForTrialEvent drives character-specific signature reactions across trial steps', () => {
  const sampleCase = generateTrialCase('AKD', 'I slept until 12 PM.');

  const entered = resolveRigMapForTrialEvent({ step: 'REGISTER_CRIME' });
  assert.equal(entered.announcer.bodyBehaviour, 'GESTURE');
  assert.equal(entered.announcer.poseVariant, 'scroll-welcome');
  assert.equal(entered.judge.facialExpression, 'NEUTRAL');
  assert.equal(entered.bailiff.poseVariant, 'alert-stance');
  assert.equal(entered.defendant.bodyBehaviour, 'NERVOUS');

  const scandal = resolveRigMapForTrialEvent({ step: 'ANNOUNCEMENT' });
  assert.equal(scandal.judge.bodyBehaviour, 'SHOCKED');
  assert.equal(scandal.announcer.poseVariant, 'scroll-announce');
  assert.equal(scandal.bailiff.bodyBehaviour, 'CONFUSED');
  assert.equal(scandal.bailiff.eyeGaze, 'judge');
  assert.equal(scandal.defendant.facialExpression, 'SHOCKED');

  const maxOutrage = sampleCase.defences.find(
    (d) => d.aggravationLevel === 'Maximum Outrage'
  );
  assert.ok(maxOutrage);

  const defence = resolveRigMapForTrialEvent({
    step: 'DEFENCE',
    selectedDefence: maxOutrage,
  });
  assert.equal(defence.judge.bodyBehaviour, 'ANGRY');
  assert.equal(defence.judge.poseVariant, 'demand-hand');
  assert.equal(defence.defendant.poseVariant, 'plead-hands');
});

test('settleCharacterSpeakingInMap and settleAllSpeakingInMap enforce single-speaker state and neutral rest mouth', () => {
  let map = createInitialRigMap();
  map = setCharacterDialogueEventInMap(map, 'announcer', 'SPEAKING', {
    mouthViseme: 'ah',
    poseVariant: 'scroll-announce',
    force: true,
  });
  map = setCharacterDialogueEventInMap(map, 'judge', 'ANGRY', {
    mouthViseme: 'oh',
    poseVariant: 'demand-hand',
    force: true,
  });

  // Settling all except judge immediately returns announcer to resting idle & neutral rest mouth
  const singleSpeaker = settleAllSpeakingInMap(map, 'judge');
  assert.equal(singleSpeaker.announcer.dialogueIntent, 'LISTENING');
  assert.equal(singleSpeaker.announcer.mouthViseme, 'rest');
  assert.equal(singleSpeaker.announcer.bodyBehaviour, 'BREATHING');
  assert.equal(singleSpeaker.announcer.poseVariant, 'default');
  assert.equal(singleSpeaker.judge.dialogueIntent, 'ANGRY');

  // Settling judge directly resets judge to neutral rest mouth and idle breathing
  const allSettled = settleCharacterSpeakingInMap(singleSpeaker, 'judge');
  assert.equal(allSettled.judge.dialogueIntent, 'LISTENING');
  assert.equal(allSettled.judge.mouthViseme, 'rest');
  assert.equal(allSettled.judge.bodyBehaviour, 'BREATHING');
  assert.equal(allSettled.judge.poseVariant, 'default');
});


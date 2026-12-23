import test from 'node:test';
import assert from 'node:assert/strict';
import { COURT_CHARACTERS, COURT_CHARACTER_LIST } from './characterRegistry';
import {
  resolveCharacterExpressionSpec,
  resolveSceneCharacters,
} from './characterLogic';
import { generateTrialCase } from '../engine/comedyEngine';

test('all four courtroom characters define every required expression', () => {
  assert.equal(COURT_CHARACTER_LIST.length, 4);

  assert.deepEqual(COURT_CHARACTERS.judge.expressionOrder, [
    'neutral',
    'angry',
    'shocked',
    'amused',
    'suspicious',
    'facepalm',
  ]);
  assert.deepEqual(COURT_CHARACTERS.announcer.expressionOrder, [
    'neutral',
    'announcing',
    'excited',
    'shocked',
  ]);
  assert.deepEqual(COURT_CHARACTERS.bailiff.expressionOrder, [
    'neutral',
    'confused',
    'nervous',
    'alert',
  ]);
  assert.deepEqual(COURT_CHARACTERS.defendant.expressionOrder, [
    'neutral',
    'nervous',
    'pleading',
    'shocked',
    'overconfident',
  ]);
});

test('resolveCharacterExpressionSpec resolves valid expressions and falls back to neutral', () => {
  const shockedJudge = resolveCharacterExpressionSpec('judge', 'shocked');
  assert.equal(shockedJudge.label, 'Shocked');
  assert.equal(shockedJudge.hasDedicatedArtwork, true);

  const fallbackSpec = resolveCharacterExpressionSpec(
    'bailiff',
    'nonexistent' as never
  );
  assert.equal(fallbackSpec.key, 'neutral');
});

test('resolveSceneCharacters transitions expressions meaningfully across trial steps', () => {
  const sampleCase = generateTrialCase('Rupsha', 'I slept until 12 PM.');

  const announcement = resolveSceneCharacters({
    step: 'ANNOUNCEMENT',
    activeCase: sampleCase,
  });
  assert.equal(announcement.activeSpeaker, 'announcer');
  assert.equal(announcement.judge.expression, 'shocked');
  assert.equal(announcement.announcer.expression, 'announcing');
  assert.equal(announcement.defendant.expression, 'shocked');

  const maxOutrageDefence = sampleCase.defences.find(
    (d) => d.aggravationLevel === 'Maximum Outrage'
  );
  assert.ok(maxOutrageDefence);

  const defenceScene = resolveSceneCharacters({
    step: 'DEFENCE',
    activeCase: sampleCase,
    selectedDefence: maxOutrageDefence,
  });
  assert.equal(defenceScene.activeSpeaker, 'judge');
  assert.equal(defenceScene.judge.expression, 'angry');
  assert.equal(defenceScene.defendant.expression, 'nervous');
  assert.equal(defenceScene.judge.dialogue, maxOutrageDefence.judgeReaction);
});

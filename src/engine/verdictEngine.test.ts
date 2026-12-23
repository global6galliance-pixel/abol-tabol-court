import test from 'node:test';
import assert from 'node:assert/strict';
import { generateTrialCase } from './comedyEngine';
import { buildVerdictRecord } from './verdictEngine';

test('strict, inspector, and mercy choices produce distinct outcomes for established evidence', () => {
  const trial = generateTrialCase('Anirban', 'I slept until 12 PM.');

  const strict = buildVerdictRecord({
    activeCase: trial,
    selectedDefence: trial.defences[0],
    juryVotes: { mercy: 0, doublePunishment: 1, makeInspector: 0 },
    juryChoice: 'Strict Jury',
  });
  const inspector = buildVerdictRecord({
    activeCase: trial,
    selectedDefence: trial.defences[0],
    juryVotes: { mercy: 0, doublePunishment: 0, makeInspector: 1 },
    juryChoice: 'Appoint Official Inspector',
  });
  const mercy = buildVerdictRecord({
    activeCase: trial,
    selectedDefence: trial.defences[0],
    juryVotes: { mercy: 1, doublePunishment: 0, makeInspector: 0 },
    juryChoice: 'Mercy Requested',
  });

  assert.equal(strict.verdictOutcome, 'guilty');
  assert.equal(inspector.verdictOutcome, 'investigation');
  assert.equal(mercy.verdictOutcome, 'mercy');
  assert.match(strict.punishment, /Doubled/i);
  assert.match(inspector.punishment, /Inspector/i);
  assert.match(mercy.punishment, /mercy|ginger cha/i);
});

test('weak evidence does not produce guilt under any selection', () => {
  const trial = generateTrialCase('Rupsha', 'zzzz');

  for (const juryChoice of [
    'Strict Jury',
    'Appoint Official Inspector',
    'Mercy Requested',
  ] as const) {
    const record = buildVerdictRecord({
      activeCase: trial,
      selectedDefence: trial.defences[0],
      juryVotes: {
        mercy: juryChoice === 'Mercy Requested' ? 1 : 0,
        doublePunishment: juryChoice === 'Strict Jury' ? 1 : 0,
        makeInspector:
          juryChoice === 'Appoint Official Inspector' ? 1 : 0,
      },
      juryChoice,
    });

    assert.notEqual(record.verdictOutcome, 'guilty');
    assert.notEqual(record.verdictOutcome, 'mercy');
    if (juryChoice === 'Appoint Official Inspector') {
      assert.equal(record.verdictOutcome, 'investigation');
    } else {
      assert.equal(record.verdictOutcome, 'acquitted');
    }
  }
});

test('missing jury choice falls back to investigation rather than automatic guilt', () => {
  const trial = generateTrialCase('Sayan', 'I slept until 12 PM.');
  const record = buildVerdictRecord({
    activeCase: trial,
    selectedDefence: trial.defences[0],
    juryVotes: { mercy: 0, doublePunishment: 0, makeInspector: 0 },
  });

  assert.equal(record.juryMajority, 'Appoint Official Inspector');
  assert.equal(record.verdictOutcome, 'investigation');
});

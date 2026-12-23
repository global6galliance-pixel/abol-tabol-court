import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CRIME_LAW_PROFILES,
  generateTrialCase,
  INITIAL_HALL_OF_SHAME,
} from './comedyEngine';

test('generateTrialCase categorizes matching crimes and preserves defendant name', () => {
  const trial = generateTrialCase('Anirban', "I ate my friend's biryani without asking.");
  assert.equal(trial.defendantName, 'Anirban');
  assert.equal(trial.sectionCode, 'Section 302-C (Chutney)');
  assert.equal(trial.defences.length, 3);
  assert.ok(trial.punishmentPool.length >= 1);
  assert.match(trial.caseNumber, /^AT-2026-\d{3}$/);
});

test('generateTrialCase handles empty inputs gracefully and seeds Hall of Shame', () => {
  const fallback = generateTrialCase('   ', '   ');
  assert.equal(fallback.defendantName, 'Anonymous Citizen');
  assert.ok(fallback.rawCrime.length > 0);
  assert.ok(CRIME_LAW_PROFILES.length >= 8);
  assert.equal(INITIAL_HALL_OF_SHAME.length, 3);
});

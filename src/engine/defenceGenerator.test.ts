import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVerdictRecord,
  generateTrialCase,
} from './comedyEngine';
import {
  DEFENCE_STRATEGY_POOL,
} from './defenceGenerator';
import { STATUTE_ORDER } from './statutes';
import {
  buildDialogueSequenceForTrialStep,
  DialogueVariationManager,
} from '../dialogue/dialogueEngine';

test('all 14 crime categories own at least 5 unique, category-exclusive defence strategies', () => {
  const globalIds = new Set<string>();
  assert.equal(STATUTE_ORDER.length, 14);

  for (const catId of STATUTE_ORDER) {
    const pool = DEFENCE_STRATEGY_POOL[catId];
    assert.ok(pool && pool.length >= 5, `${catId} must have >= 5 defence strategies`);
    const localLabels = new Set<string>();

    for (const bp of pool) {
      assert.ok(
        !globalIds.has(bp.id),
        `Duplicate defence strategy id "${bp.id}" shared across categories`
      );
      globalIds.add(bp.id);
      assert.ok(bp.strategyLabel.trim().length > 3);
      assert.ok(
        !localLabels.has(bp.strategyLabel),
        `Duplicate strategy label "${bp.strategyLabel}" inside ${catId}`
      );
      localLabels.add(bp.strategyLabel);
    }
  }
});

test('two different crimes inside the same category generate distinct contextual defences with zero cross-contamination', () => {
  const biryani = generateTrialCase(
    'Soham',
    "I ate my roommate's biryani without asking."
  );
  const cake = generateTrialCase(
    'Ananya',
    "I ate my sister's cake without asking."
  );

  assert.equal(biryani.categoryId, 'food-offence');
  assert.equal(cake.categoryId, 'food-offence');
  assert.equal(biryani.defences.length, 3);
  assert.equal(cake.defences.length, 3);

  const biryaniJoined = biryani.defences
    .map((d) => `${d.argument} ${d.judgeReaction} ${d.spokenPlea}`)
    .join(' ')
    .toLowerCase();
  const cakeJoined = cake.defences
    .map((d) => `${d.argument} ${d.judgeReaction} ${d.spokenPlea}`)
    .join(' ')
    .toLowerCase();

  assert.doesNotMatch(biryaniJoined, /cake|sister/);
  assert.doesNotMatch(cakeJoined, /biryani|roommate/);

  // Same crime category with different wording yields distinct defence set or contextual phrasing
  const sleep1 = generateTrialCase('Rupsha', 'I slept until 12 PM.');
  const sleep2 = generateTrialCase(
    'Rupsha',
    'I fell asleep during the afternoon meeting.'
  );
  assert.equal(sleep1.categoryId, 'sleep-negligence');
  assert.equal(sleep2.categoryId, 'sleep-negligence');
  const set1 = sleep1.defences.map((d) => d.id).join(',');
  const set2 = sleep2.defences.map((d) => d.id).join(',');
  assert.notEqual(
    set1,
    set2,
    'Different sleep confessions should rotate to distinct defence strategy sets'
  );
});

test('two crimes from different categories share zero defence strategy IDs or excuses', () => {
  const alarm = generateTrialCase('Debu', 'I ignored 10 morning alarms.');
  const fridge = generateTrialCase(
    'Tisha',
    'I opened the refrigerator 6 times without taking anything.'
  );

  assert.equal(alarm.categoryId, 'alarm-negligence');
  assert.equal(fridge.categoryId, 'fridge-staring');

  const alarmIds = new Set(alarm.defences.map((d) => d.id));
  for (const d of fridge.defences) {
    assert.ok(!alarmIds.has(d.id), `Unexpected shared defence id ${d.id}`);
  }

  const alarmArgs = new Set(alarm.defences.map((d) => d.argument));
  for (const d of fridge.defences) {
    assert.ok(!alarmArgs.has(d.argument), 'Different categories must not share excuses');
  }
});

test('Bengali, mixed Bengali-English, multi-action, negated, and ambiguous descriptions produce aligned defences, Judge rebuttals, charges, and verdicts', () => {
  const cases = [
    { name: 'Rupsha', crime: 'আমি দুপুর ১২টা পর্যন্ত ঘুমিয়ে ছিলাম।', cat: 'sleep-negligence' },
    { name: 'Sayan', crime: 'আমি বন্ধুর biryani না বলে খেয়ে নিয়েছি।', cat: 'food-offence' },
    { name: 'Anirban', crime: 'I ignored my alarm and slept until 12 PM.', cat: 'alarm-negligence', altCat: 'sleep-negligence' },
    { name: 'Priya', crime: "I did not eat my friend's food.", cat: 'general-mischief' },
    { name: 'Joy', crime: 'Something mildly unusual happened.', cat: 'general-mischief' },
  ];

  const vm = new DialogueVariationManager(2026);

  for (const item of cases) {
    const tc = generateTrialCase(item.name, item.crime);
    if (item.altCat) {
      assert.ok(tc.categoryId === item.cat || tc.categoryId === item.altCat);
    } else {
      assert.equal(tc.categoryId, item.cat);
    }

    assert.equal(tc.defences.length, 3);
    assert.equal(tc.indictmentCounts.length, 3);
    assert.equal(new Set(tc.defences.map((d) => d.id)).size, 3);
    assert.equal(new Set(tc.defences.map((d) => d.strategyLabel)).size, 3);

    for (const defOpt of tc.defences) {
      assert.ok(defOpt.strategyLabel && defOpt.strategyLabel.length > 0);
      assert.ok(defOpt.spokenPlea && /[\u0980-\u09FF]/.test(defOpt.spokenPlea));
      assert.ok(
        defOpt.spokenJudgeRebuttal &&
          /[\u0980-\u09FF]/.test(defOpt.spokenJudgeRebuttal)
      );
      assert.doesNotMatch(defOpt.argument, /\{[a-zA-Z]+\}/);
      assert.doesNotMatch(defOpt.judgeReaction, /\{[a-zA-Z]+\}/);

      const defSeq = buildDialogueSequenceForTrialStep({
        step: 'DEFENCE',
        defendantName: item.name,
        activeCase: tc,
        selectedDefence: defOpt,
        variationManager: vm,
      });
      assert.equal(defSeq.turns.length, 4);
      assert.equal(defSeq.turns[0].voiceAssetId, 'announcer/A06');
      assert.equal(defSeq.turns[1].voiceAssetId, 'defendant/D06');
      assert.equal(defSeq.turns[3].canUsePrerecordedAudio, true);
    }

    const rec = buildVerdictRecord({
      activeCase: tc,
      selectedDefence: tc.defences[0],
      juryVotes: { mercy: 2, doublePunishment: 5, makeInspector: 1 },
    });
    assert.equal(rec.selectedDefenceId, tc.defences[0].id);
    assert.equal(rec.selectedDefence, tc.defences[0].argument);
    assert.equal(rec.judgeReaction, tc.defences[0].judgeReaction);
    assert.equal(rec.sectionCode, tc.sectionCode);
  }
});

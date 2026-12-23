import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeCrime } from './crimeAnalyzer';
import {
  ALL_STATUTES,
  getStatuteByCategory,
  getStatuteBySectionCode,
  getValidRelatedStatutes,
} from './statutes';
import {
  CRIME_LAW_PROFILES,
  INITIAL_HALL_OF_SHAME,
  SUGGESTED_CRIMES,
  buildVerdictRecord,
  generateTrialCase,
} from './comedyEngine';
import { buildDialogueSequenceForTrialStep } from '../dialogue/dialogueEngine';

test('1. Existing suggested sample crimes map accurately to their authoritative categories and sections', () => {
  const expected: Array<[string, string, string]> = [
    ['I slept until 12 PM.', 'sleep-negligence', 'Section 420-B'],
    ["I ate my friend's food without asking.", 'food-offence', 'Section 302-C (Chutney)'],
    ['I ignored my alarm.', 'alarm-negligence', 'Section 421-S'],
    ['I started studying one day before the exam.', 'academic-negligence', 'Section 101-F'],
    ['I said "I\'m coming" but arrived an hour late.', 'time-management', 'Section 555-T'],
    ['I opened the fridge 5 times expecting new food.', 'fridge-staring', 'Section 007-R'],
    ['I drank 6 cups of cha before noon.', 'cha-addiction', 'Section 777-C'],
    ['I left my friend on Seen for 3 days.', 'social-negligence', 'Section 202-R'],
  ];

  assert.equal(SUGGESTED_CRIMES.length, expected.length);
  for (const [crime, categoryId, sectionCode] of expected) {
    const analysis = analyzeCrime(crime);
    assert.equal(
      analysis.primaryCategoryId,
      categoryId,
      `Expected "${crime}" to match ${categoryId}, got ${analysis.primaryCategoryId}`
    );
    const trial = generateTrialCase('Sayak', crime);
    assert.equal(trial.sectionCode, sectionCode);
    assert.equal(trial.rawCrime, crime);
  }
});

test('2. Unfamiliar / bizarre crimes fall back safely to general-mischief without unrelated sections', () => {
  const unfamiliarInputs = [
    'I organized my sock drawer by mood.',
    'I waved back at someone who was waving behind me.',
    'I alphabetized my spice rack at midnight.',
  ];
  for (const input of unfamiliarInputs) {
    const analysis = analyzeCrime(input);
    assert.equal(analysis.primaryCategoryId, 'general-mischief');
    assert.equal(analysis.isFallback, true);
    assert.deepEqual(analysis.secondaryCategoryIds, []);
    const trial = generateTrialCase('Rupsha', input);
    assert.equal(trial.sectionCode, 'Section 999-A (Miscellaneous Nonsense)');
    assert.equal(trial.additionalSections.length, 0);
  }
});

test('3. Bengali Unicode-only inputs classify accurately', () => {
  const cases: Array<[string, string]> = [
    ['আমি দুপুর ১২টা পর্যন্ত ঘুমিয়েছিলাম।', 'sleep-negligence'],
    ['আমি অ্যালার্ম বন্ধ করে দিয়েছি।', 'alarm-negligence'],
    ['আমি বন্ধুর বিরিয়ানি না বলে খেয়ে নিয়েছি।', 'food-offence'],
    ['আমি পরীক্ষার আগের রাতে পড়াশোনা করিনি।', 'academic-negligence'],
    ['আমি আজ ক্লাসে যাইনি।', 'attendance-offence'],
    ['আমি বন্ধুর মেসেজ সিন করে রিপ্লাই দিইনি।', 'social-negligence'],
    ['আমি ফ্রিজ খুলে তাকিয়ে ছিলাম।', 'fridge-staring'],
    ['আমি সকাল থেকে ২ কাপ চা খেয়েছি।', 'cha-addiction'],
    ['আমি বাসন মাজিনি আর ঘর গোছাইনি।', 'household-offence'],
  ];

  for (const [bnText, expectedCategory] of cases) {
    const analysis = analyzeCrime(bnText);
    assert.equal(analysis.languageProfile, 'bengali');
    assert.equal(
      analysis.primaryCategoryId,
      expectedCategory,
      `Bengali input "${bnText}" classified as ${analysis.primaryCategoryId} instead of ${expectedCategory}`
    );
  }
});

test('4. English-only inputs and extracted factual details never invent unrelated quantities or items', () => {
  const teaCase = generateTrialCase('Anirban', 'I drank 2 cups of cha before noon.');
  assert.equal(teaCase.categoryId, 'cha-addiction');
  assert.equal(teaCase.analysis.details.quantity?.value, 2);
  assert.ok(teaCase.scandalHeadline.includes('2 CUPS'));
  assert.ok(!teaCase.scandalHeadline.includes('6'));
  assert.ok(!teaCase.narratorAnnouncement.includes('6 cups'));

  const cakeCase = generateTrialCase('Rupsha', "I ate my sister's cake without asking.");
  assert.equal(cakeCase.categoryId, 'food-offence');
  assert.equal(cakeCase.analysis.details.target, 'sister');
  assert.equal(cakeCase.analysis.details.objectOrActivity, 'cake');
  assert.ok(cakeCase.scandalHeadline.includes("SISTER'S CAKE"));
  assert.ok(!cakeCase.scandalHeadline.toLowerCase().includes('biryani'));
  assert.ok(!cakeCase.narratorAnnouncement.toLowerCase().includes('biryani'));
});

test('5. Mixed Bengali-English inputs classify cleanly', () => {
  const cases: Array<[string, string]> = [
    ['আমি বন্ধুর message seen করে রেখেছি।', 'social-negligence'],
    ['আজকে morning class bunk করেছি।', 'attendance-offence'],
    ['আমি exam এর আগের দিন Netflix দেখেছি।', 'entertainment-offence'],
    ['রাত অবধি reels scroll করেছি।', 'digital-addiction'],
  ];

  for (const [text, expectedCategory] of cases) {
    const analysis = analyzeCrime(text);
    assert.equal(analysis.languageProfile, 'mixed');
    assert.equal(
      analysis.primaryCategoryId,
      expectedCategory,
      `Mixed input "${text}" got ${analysis.primaryCategoryId}`
    );
  }
});

test('6. Romanised Bengali (Banglish) inputs classify accurately', () => {
  const cases: Array<[string, string]> = [
    ['aaj sokale ghumiyechilam, uthini', 'sleep-negligence'],
    ['bondhur tiffin kheyechi', 'food-offence'],
    ['kal porikkha kintu porini', 'academic-negligence'],
    ['berocchi bole deri korechi', 'time-management'],
    ['bondhur message seen kore reply diini', 'social-negligence'],
    ['frij khule bose chilam', 'fridge-staring'],
  ];

  for (const [text, expectedCategory] of cases) {
    const analysis = analyzeCrime(text);
    assert.equal(analysis.languageProfile, 'romanized-bengali');
    assert.equal(
      analysis.primaryCategoryId,
      expectedCategory,
      `Banglish input "${text}" got ${analysis.primaryCategoryId}`
    );
  }
});

test('7. Similar crimes with distinct meanings route to distinct specialized categories', () => {
  assert.equal(analyzeCrime('I slept until 12 PM.').primaryCategoryId, 'sleep-negligence');
  assert.equal(analyzeCrime('I ignored my alarm.').primaryCategoryId, 'alarm-negligence');
  assert.equal(analyzeCrime('I scrolled reels for 2 hours.').primaryCategoryId, 'digital-addiction');
  assert.equal(analyzeCrime('I left my friend on seen.').primaryCategoryId, 'social-negligence');
  assert.equal(analyzeCrime('I binge-watched a whole web series.').primaryCategoryId, 'entertainment-offence');
  assert.equal(analyzeCrime('I bunked my morning class.').primaryCategoryId, 'attendance-offence');
  assert.equal(analyzeCrime('I started studying the night before the exam.').primaryCategoryId, 'academic-negligence');
  assert.equal(analyzeCrime('I piled 9 shirts on my bedroom chair.').primaryCategoryId, 'household-offence');
  assert.equal(analyzeCrime('I postponed my workout until Monday.').primaryCategoryId, 'procrastination');
});

test('8. Multi-action & contrast sentences prioritize the primary offence and keep only valid related secondaries', () => {
  const netflixInstead = analyzeCrime('I watched Netflix instead of studying.');
  assert.equal(netflixInstead.primaryCategoryId, 'entertainment-offence');

  const sleepAlarm = analyzeCrime('I ignored my alarm and slept until 12 PM.');
  assert.ok(
    sleepAlarm.primaryCategoryId === 'alarm-negligence' ||
      sleepAlarm.primaryCategoryId === 'sleep-negligence'
  );
  const validRelated = getValidRelatedStatutes(
    sleepAlarm.primaryCategoryId,
    sleepAlarm.secondaryCategoryIds
  );
  assert.ok(validRelated.length <= 2);
  for (const rel of validRelated) {
    assert.notEqual(rel.categoryId, sleepAlarm.primaryCategoryId);
    assert.ok(
      getStatuteByCategory(sleepAlarm.primaryCategoryId).relatedSections.includes(
        rel.categoryId
      )
    );
  }
});

test('9. Negation distinguishes negated non-offences from negated-duty offences', () => {
  // Negating a positive-action crime must NOT convict for that action
  const didNotEat = analyzeCrime("I didn't eat my friend's food.");
  assert.notEqual(didNotEat.primaryCategoryId, 'food-offence');

  const didNotSleepLate = analyzeCrime("I didn't sleep late, actually did homework.");
  assert.notEqual(didNotSleepLate.primaryCategoryId, 'sleep-negligence');

  // "Without asking" must NOT falsely negate "ate"
  const withoutAsking = analyzeCrime("Without asking, I ate my friend's cake.");
  assert.equal(withoutAsking.primaryCategoryId, 'food-offence');

  // Negating an expected duty IS the offence (crimeWhenNegated)
  assert.equal(
    analyzeCrime("I didn't reply to my friend's message.").primaryCategoryId,
    'social-negligence'
  );
  assert.equal(
    analyzeCrime("I didn't attend class today.").primaryCategoryId,
    'attendance-offence'
  );
  assert.equal(
    analyzeCrime("I didn't wash the dishes.").primaryCategoryId,
    'household-offence'
  );
});

test('10. Overlapping/weak keywords and substring traps never hijack classification', () => {
  // Previously 'cha' vs 'morning' tied 1-1 and picked sleep-alarm
  assert.equal(analyzeCrime('I drank cha in the morning').primaryCategoryId, 'cha-addiction');
  // Previously 'late' contained 'ate' substring
  assert.equal(analyzeCrime('I arrived late to the meeting').primaryCategoryId, 'time-management');
  // Single weak context-only word stays safely in general-mischief
  assert.equal(analyzeCrime('In the morning').primaryCategoryId, 'general-mischief');
  assert.equal(analyzeCrime('My friend').primaryCategoryId, 'general-mischief');
  assert.equal(analyzeCrime('hi').needsClarification, true);
});

test('11. Statute Book, CRIME_LAW_PROFILES, generated charges, and Hall of Shame share one authoritative registry', () => {
  assert.equal(ALL_STATUTES.length, 14);
  assert.equal(CRIME_LAW_PROFILES.length, ALL_STATUTES.length);

  for (const statute of ALL_STATUTES) {
    assert.equal(getStatuteBySectionCode(statute.sectionCode)?.categoryId, statute.categoryId);
    const sampleTrial = generateTrialCase('Test Citizen', statute.exampleCrime);
    assert.equal(sampleTrial.categoryId, statute.categoryId);
    assert.equal(sampleTrial.sectionCode, statute.sectionCode);
    assert.equal(sampleTrial.actTitle, statute.actTitle);
  }

  for (const record of INITIAL_HALL_OF_SHAME) {
    const matched = getStatuteBySectionCode(record.sectionCode);
    assert.ok(matched, `Hall of Shame seed ${record.id} uses unknown section ${record.sectionCode}`);
    assert.equal(record.actTitle, matched!.actTitle);
  }
});

test('12. All four characters receive consistent caseId and sectionCode and dynamic lines disable prerecorded audio', () => {
  const trialCase = generateTrialCase('Sayak', 'I drank 2 cups of cha before noon.');
  assert.equal(trialCase.sectionCode, 'Section 777-C');

  const announcement = buildDialogueSequenceForTrialStep({
    step: 'ANNOUNCEMENT',
    activeCase: trialCase,
    historyBuffer: [],
  });
  assert.deepEqual(
    announcement.turns.map((t) => t.speaker),
    ['announcer', 'judge', 'defendant', 'bailiff']
  );

  for (const turn of announcement.turns) {
    assert.equal(turn.caseId, trialCase.id);
    assert.equal(turn.sectionCode, trialCase.sectionCode);
    if (turn.speechSource === 'dynamic') {
      assert.equal(turn.canUsePrerecordedAudio, false);
      assert.equal(turn.voiceAssetPath, '');
    }
    assert.ok(!turn.text.includes('৬ ভাঁড়'), 'Dialogue must not invent 6 cups when user drank 2');
    assert.ok(!turn.text.includes('6 cups'), 'Dialogue must not invent 6 cups when user drank 2');
  }
  assert.ok(['judge/J03', 'judge/J04', 'judge/J05'].includes(announcement.turns[1].voiceAssetId));
  assert.equal(trialCase.analysis.details.quantity?.raw, '2 cups');
});

test('13. Verdict and Certificate record preserve exact statute, defence, severity, and related sections', () => {
  const trialCase = generateTrialCase('Rupsha', 'I ignored my alarm and slept until 12 PM.');
  const defence = trialCase.defences[0];
  const record = buildVerdictRecord({
    activeCase: trialCase,
    selectedDefence: defence,
    juryVotes: { mercy: 0, doublePunishment: 5, makeInspector: 1 },
    verdictTitleOverride: 'GUILTY OF EXTREME NONSENSE',
    punishmentIndex: 0,
  });

  assert.equal(record.caseNumber, trialCase.caseNumber);
  assert.equal(record.categoryId, trialCase.categoryId);
  assert.equal(record.sectionCode, trialCase.sectionCode);
  assert.equal(record.actTitle, trialCase.actTitle);
  assert.equal(record.chargeTitle, trialCase.chargeTitle);
  assert.deepEqual(record.additionalSections, trialCase.additionalSections);
  assert.equal(record.selectedDefenceId, defence.id);
  assert.equal(record.selectedDefence, defence.argument);
  assert.equal(record.judgeReaction, defence.judgeReaction);
  assert.equal(record.juryMajority, 'Strict Jury');
  assert.ok(record.punishment.includes('Doubled'));
});

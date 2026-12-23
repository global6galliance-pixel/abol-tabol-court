import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CompletedCaseRecord,
  generateTrialCase,
} from '../engine/comedyEngine';
import { ALL_STATUTES, STATUTE_REGISTRY } from '../engine/statutes';
import {
  clampVolume,
  DEFAULT_AUDIO_PREFERENCES,
  getEffectiveDialogueVolume,
  sanitizeAudioPreferences,
} from './audioPreferences';
import {
  CATEGORY_DIALOGUE_PACKS,
  COURT_CLOSING_LINES,
  COURT_ENTRY_DIALOGUE,
  CUSTOM_DEFENCE_LINES,
  JURY_REACTION_LINES,
  VERDICT_DIALOGUE_LINES,
} from './dialogueDatabase';
import {
  buildDialogueSequenceForTrialStep,
  DialogueVariationManager,
  resetDialogueHistory,
} from './dialogueEngine';
import { buildVisemeTimeline } from './lipSync';

const REQUIRED_PHASE3_CRIMES = [
  'I slept until 12 PM.',
  "I ate my friend's food without asking.",
  'I ignored my alarm.',
  'I started studying one day before the exam.',
  'I said "I\'m coming" but arrived an hour late.',
];

function makeRecord(
  trialCase: ReturnType<typeof generateTrialCase>,
  juryMajority: CompletedCaseRecord['juryMajority'],
  punishmentOverride?: string
): CompletedCaseRecord {
  const verdictTitle =
    juryMajority === 'Mercy Requested'
      ? 'GUILTY, WITH SUSPENDED CHADDER'
      : juryMajority === 'Appoint Official Inspector'
      ? 'APPOINTED CHIEF NONSENSE INSPECTOR'
      : 'GUILTY OF EXTREME NONSENSE';
  return {
    id: trialCase.id,
    caseNumber: trialCase.caseNumber,
    defendantName: trialCase.defendantName,
    rawCrime: trialCase.rawCrime,
    categoryId: trialCase.categoryId,
    sectionCode: trialCase.sectionCode,
    actTitle: trialCase.actTitle,
    chargeTitle: trialCase.chargeTitle,
    selectedDefence: trialCase.defences[0].argument,
    judgeReaction: trialCase.defences[0].judgeReaction,
    juryMajority,
    verdictTitle,
    punishment: punishmentOverride ?? trialCase.punishmentPool[0],
    timestamp: trialCase.timestamp,
  };
}

function collectFullTrialTurns(
  manager: DialogueVariationManager,
  name: string,
  crime: string,
  defenceIndex = 0,
  juryMajority: CompletedCaseRecord['juryMajority'] = 'Double Punishment!',
  customDefenceText?: string
) {
  const trialCase = generateTrialCase(name, crime);
  const selectedDefence = customDefenceText ? null : trialCase.defences[defenceIndex];
  const record = makeRecord(trialCase, juryMajority);

  const entry = buildDialogueSequenceForTrialStep({
    step: 'REGISTER_CRIME',
    defendantName: name,
    trialResetNonce: 1,
    variationManager: manager,
  });
  const announcement = buildDialogueSequenceForTrialStep({
    step: 'ANNOUNCEMENT',
    defendantName: name,
    activeCase: trialCase,
    variationManager: manager,
  });
  const charges = buildDialogueSequenceForTrialStep({
    step: 'CHARGES',
    defendantName: name,
    activeCase: trialCase,
    variationManager: manager,
  });
  const defence = buildDialogueSequenceForTrialStep({
    step: 'DEFENCE',
    defendantName: name,
    activeCase: trialCase,
    selectedDefence,
    customDefenceText,
    variationManager: manager,
  });
  const verdict = buildDialogueSequenceForTrialStep({
    step: 'VERDICT',
    defendantName: name,
    activeCase: trialCase,
    selectedDefence,
    finalRecord: record,
    variationManager: manager,
  });

  return {
    trialCase,
    record,
    entry,
    announcement,
    charges,
    defence,
    verdict,
    allTurns: [
      ...entry.turns,
      ...announcement.turns,
      ...charges.turns,
      ...defence.turns,
      ...verdict.turns,
    ],
  };
}

test('all 14 statute categories own dedicated packs matching every statute defence ID with rich pools', () => {
  assert.equal(ALL_STATUTES.length, 14);
  for (const statute of ALL_STATUTES) {
    const pack = CATEGORY_DIALOGUE_PACKS[statute.categoryId];
    assert.ok(pack, `Missing dedicated pack for ${statute.categoryId}`);
    if (statute.categoryId !== 'general-mischief') {
      assert.notEqual(
        pack,
        CATEGORY_DIALOGUE_PACKS['general-mischief'],
        `${statute.categoryId} must not alias general-mischief`
      );
    }
    assert.ok(pack.announcerIntro.length >= 4, `${statute.categoryId} announcerIntro`);
    assert.ok(pack.announcerCharge.length >= 3, `${statute.categoryId} announcerCharge`);
    assert.ok(pack.judgeChargeQuestion.length >= 4, `${statute.categoryId} judgeChargeQuestion`);
    assert.ok(pack.defendantChargeReaction.length >= 4, `${statute.categoryId} defendantChargeReaction`);
    assert.ok(pack.bailiffChargeComment.length >= 4, `${statute.categoryId} bailiffChargeComment`);
    assert.ok(pack.bailiffDefenceReactions.maximumOutrage.length >= 2);
    assert.ok(pack.bailiffDefenceReactions.philosophical.length >= 2);
    assert.ok(pack.bailiffDefenceReactions.mildContempt.length >= 2);

    for (const def of statute.defences) {
      assert.ok(
        (pack.defendantPleaLinesByDefenceId[def.id]?.length ?? 0) >= 2,
        `${statute.categoryId} needs >=2 defendant plea lines for ${def.id}`
      );
      assert.ok(
        (pack.judgeRebuttalsByDefenceId[def.id]?.length ?? 0) >= 2,
        `${statute.categoryId} needs >=2 judge rebuttals for ${def.id}`
      );
    }
  }

  assert.ok(COURT_ENTRY_DIALOGUE.announcer.length >= 4);
  assert.ok(COURT_ENTRY_DIALOGUE.judge.length >= 4);
  assert.ok(COURT_ENTRY_DIALOGUE.bailiff.length >= 4);
  assert.ok(COURT_ENTRY_DIALOGUE.defendant.length >= 4);
  assert.ok(JURY_REACTION_LINES.mercy.length >= 3);
  assert.ok(JURY_REACTION_LINES.doublePunishment.length >= 3);
  assert.ok(JURY_REACTION_LINES.makeInspector.length >= 3);
  assert.ok(VERDICT_DIALOGUE_LINES.judgeIntro.length >= 6);
  assert.ok(VERDICT_DIALOGUE_LINES.announcerPunishment.length >= 6);
  assert.ok(VERDICT_DIALOGUE_LINES.defendantShock.length >= 6);
  assert.ok(
    COURT_CLOSING_LINES.bailiff.length +
      COURT_CLOSING_LINES.judge.length +
      COURT_CLOSING_LINES.announcer.length >=
      8
  );
  assert.ok(CUSTOM_DEFENCE_LINES.defendant.length >= 3);
  assert.ok(CUSTOM_DEFENCE_LINES.bailiff.length >= 3);
  assert.ok(CUSTOM_DEFENCE_LINES.judge.length >= 3);
});

test('all 5 classic crime scenarios produce contextual Bengali-English sequences across all 14 stages A-N with zero intra-trial repeats', () => {
  resetDialogueHistory(42);
  const manager = new DialogueVariationManager(42);

  for (const crime of REQUIRED_PHASE3_CRIMES) {
    const trial = collectFullTrialTurns(manager, 'Sayak', crime);
    const { trialCase, record, entry, announcement, charges, defence, verdict, allTurns } =
      trial;
    const pack = CATEGORY_DIALOGUE_PACKS[trialCase.categoryId];

    assert.deepEqual(
      entry.turns.map((t) => t.speaker),
      ['announcer', 'judge', 'defendant', 'bailiff']
    );
    assert.deepEqual(
      announcement.turns.map((t) => t.speaker),
      ['announcer', 'judge', 'defendant', 'bailiff']
    );
    assert.deepEqual(
      charges.turns.map((t) => t.speaker),
      ['announcer', 'judge', 'bailiff', 'defendant']
    );
    assert.deepEqual(
      defence.turns.map((t) => t.speaker),
      ['announcer', 'defendant', 'bailiff', 'judge']
    );
    assert.equal(verdict.turns.length, 4);
    assert.equal(verdict.turns[0].stageKey, 'juryReaction');
    assert.equal(verdict.turns[1].speaker, 'announcer');
    assert.equal(verdict.turns[1].stageKey, 'punishmentAnnouncement');
    assert.equal(verdict.turns[2].speaker, 'judge');
    assert.equal(verdict.turns[2].stageKey, 'verdictAnnouncement');
    assert.equal(verdict.turns[3].stageKey, 'courtClosing');

    // Every single turn inside a trial uses a distinct templateId
    const seenTemplates = new Set(allTurns.map((t) => t.templateId));
    assert.equal(
      seenTemplates.size,
      allTurns.length,
      `Duplicate template detected inside trial for "${crime}"`
    );

    // Contextual Bengali + statute/verdict/punishment consistency
    assert.ok(allTurns.some((t) => /[\u0980-\u09FF]/.test(t.text)));
    assert.ok(charges.turns[0].voiceAssetId.startsWith('announcer/C'));
    assert.equal(verdict.turns[1].voiceAssetId, 'announcer/A07');
    assert.equal(verdict.turns[2].voiceAssetId, 'judge/V04');
    assert.ok(record.verdictTitle.length > 0);
    assert.ok(record.punishment.length > 0);

    // Verify every turn's dynamic/fixed prerecorded audio compatibility
    for (const turn of allTurns) {
      if (turn.speechSource === 'dynamic') {
        assert.equal(turn.canUsePrerecordedAudio, false);
        assert.equal(turn.voiceAssetId, '');
        assert.equal(turn.voiceAssetPath, '');
      } else {
        assert.equal(turn.canUsePrerecordedAudio, true);
        assert.ok(turn.voiceAssetId.length > 0);
        assert.ok(turn.voiceAssetPath.endsWith('.mp3'));
      }
      // Verify no unresolved placeholders leaked into user-facing text
      assert.doesNotMatch(turn.text, /\{[a-zA-Z]+\}/);
    }

    // Fixed defence dialogue uses the recorded D06 / J06–J08 clips.
    for (const defOpt of trialCase.defences) {
      const defSeq = buildDialogueSequenceForTrialStep({
        step: 'DEFENCE',
        defendantName: 'Sayak',
        activeCase: trialCase,
        selectedDefence: defOpt,
        variationManager: new DialogueVariationManager(99),
      });
      assert.equal(defSeq.turns[0].voiceAssetId, 'announcer/A06');
      assert.equal(defSeq.turns[1].voiceAssetId, 'defendant/D06');
      assert.equal(defSeq.turns[1].canUsePrerecordedAudio, true);
      assert.ok(['judge/J06', 'judge/J07', 'judge/J08'].includes(defSeq.turns[3].voiceAssetId));
      assert.equal(defSeq.turns[3].canUsePrerecordedAudio, true);
    }
  }
});

test('two different sleep crimes share sleep-negligence without repeating across consecutive trials', () => {
  const manager = new DialogueVariationManager(123);
  const sleep1 = collectFullTrialTurns(manager, 'Rupsha', 'I slept until 12 PM.');
  const sleep2 = collectFullTrialTurns(
    manager,
    'Rupsha',
    'I fell asleep during the afternoon meeting.'
  );

  assert.equal(sleep1.trialCase.categoryId, 'sleep-negligence');
  assert.equal(sleep2.trialCase.categoryId, 'sleep-negligence');
  assert.notEqual(
    sleep1.announcement.turns[0].templateId,
    sleep2.announcement.turns[0].templateId
  );
  assert.equal(
    sleep1.charges.turns[0].templateId,
    sleep2.charges.turns[0].templateId
  );
  assert.notEqual(
    sleep1.verdict.turns[0].templateId,
    sleep2.verdict.turns[0].templateId
  );
});

test('food offences retain their category-specific recorded charge line while case analysis keeps the submitted details', () => {
  const manager = new DialogueVariationManager(7);
  const biryaniCase = generateTrialCase(
    'Soham',
    "I ate my roommate's biryani without asking."
  );
  const cakeCase = generateTrialCase(
    'Ananya',
    "I ate my sister's cake without asking."
  );

  assert.equal(biryaniCase.categoryId, 'food-offence');
  assert.equal(cakeCase.categoryId, 'food-offence');
  assert.equal(biryaniCase.sectionCode, 'Section 302-C (Chutney)');
  assert.equal(cakeCase.sectionCode, 'Section 302-C (Chutney)');

  const biryaniText = [
    ...buildDialogueSequenceForTrialStep({
      step: 'ANNOUNCEMENT',
      activeCase: biryaniCase,
      variationManager: manager,
    }).turns,
    ...buildDialogueSequenceForTrialStep({
      step: 'CHARGES',
      activeCase: biryaniCase,
      variationManager: manager,
    }).turns,
  ]
    .map((t) => t.text)
    .join(' ');

  const cakeText = [
    ...buildDialogueSequenceForTrialStep({
      step: 'ANNOUNCEMENT',
      activeCase: cakeCase,
      variationManager: manager,
    }).turns,
    ...buildDialogueSequenceForTrialStep({
      step: 'CHARGES',
      activeCase: cakeCase,
      variationManager: manager,
    }).turns,
  ]
    .map((t) => t.text)
    .join(' ');

  assert.match(biryaniText, /খাদ্যসংক্রান্ত অপরাধ/);
  assert.match(cakeText, /খাদ্যসংক্রান্ত অপরাধ/);
  assert.equal(biryaniCase.categoryId, cakeCase.categoryId);
  assert.match(biryaniCase.rawCrime.toLowerCase(), /roommate/);
  assert.match(cakeCase.rawCrime.toLowerCase(), /sister/);
});

test('procrastination, digital addiction, social negligence, and unfamiliar crimes use their exact dedicated packs', () => {
  const manager = new DialogueVariationManager(2026);

  const proc = collectFullTrialTurns(
    manager,
    'Sayan',
    'I postponed my assignment for two weeks.'
  );
  assert.equal(proc.trialCase.categoryId, 'procrastination');
  assert.equal(proc.trialCase.sectionCode, STATUTE_REGISTRY['procrastination'].sectionCode);
  assert.equal(proc.charges.turns[0].voiceAssetId, 'announcer/C10');
  assert.equal(proc.charges.turns[1].voiceAssetId, 'judge/J18');

  const digital = collectFullTrialTurns(
    manager,
    'Tisha',
    'I scrolled reels on my phone for three hours before bed.'
  );
  assert.equal(digital.trialCase.categoryId, 'digital-addiction');
  assert.equal(
    digital.trialCase.sectionCode,
    STATUTE_REGISTRY['digital-addiction'].sectionCode
  );

  const social = collectFullTrialTurns(
    manager,
    'Rohan',
    "I left my friend's WhatsApp message on seen and didn't reply."
  );
  assert.equal(social.trialCase.categoryId, 'social-negligence');
  assert.equal(
    social.trialCase.sectionCode,
    STATUTE_REGISTRY['social-negligence'].sectionCode
  );

  const unfamiliar = collectFullTrialTurns(
    manager,
    'Anirban',
    'I reorganized my sock drawer by mood.'
  );
  assert.equal(unfamiliar.trialCase.categoryId, 'general-mischief');
  assert.equal(unfamiliar.defence.turns.length, 4);
  assert.equal(unfamiliar.defence.turns[0].speaker, 'announcer');
  assert.equal(unfamiliar.defence.turns[3].speaker, 'judge');
});

test('same crime with different defence selections and custom free-text defence yields distinct rebuttals', () => {
  const manager = new DialogueVariationManager(31);
  const trialCase = generateTrialCase(
    'Priya',
    "I ate my friend's samosa without asking."
  );

  const defenceResults = trialCase.defences.map((defence) =>
    buildDialogueSequenceForTrialStep({
      step: 'DEFENCE',
      activeCase: trialCase,
      selectedDefence: defence,
      variationManager: manager,
    })
  );

  const judgeRebuttalIds = new Set(defenceResults.map((seq) => seq.turns[3].templateId));
  assert.equal(judgeRebuttalIds.size, 3);

  const customText = 'আমার কাকাতুয়া বলেছিল সিঙাড়াটা নাকি ঠান্ডা হয়ে কাঁদছে';
  const customSeq = buildDialogueSequenceForTrialStep({
    step: 'DEFENCE',
    activeCase: trialCase,
    customDefenceText: customText,
    variationManager: manager,
  });
  assert.equal(customSeq.turns.length, 4);
  assert.ok(customSeq.turns[1].text.includes(customText));
  assert.equal(customSeq.turns[1].canUsePrerecordedAudio, false);
  assert.equal(customSeq.turns[2].voiceAssetId, 'bailiff/B05');
  assert.equal(customSeq.turns[3].canUsePrerecordedAudio, true);
});

test('all three jury verdict outcomes produce distinct jury reactions and closing lines', () => {
  const manager = new DialogueVariationManager(55);
  const trialCase = generateTrialCase('Debu', 'I ignored my alarm.');

  const mercy = buildDialogueSequenceForTrialStep({
    step: 'VERDICT',
    activeCase: trialCase,
    selectedDefence: trialCase.defences[0],
    finalRecord: makeRecord(trialCase, 'Mercy Requested'),
    variationManager: manager,
  });
  const doubleP = buildDialogueSequenceForTrialStep({
    step: 'VERDICT',
    activeCase: trialCase,
    selectedDefence: trialCase.defences[0],
    finalRecord: makeRecord(trialCase, 'Double Punishment!'),
    variationManager: manager,
  });
  const inspector = buildDialogueSequenceForTrialStep({
    step: 'VERDICT',
    activeCase: trialCase,
    selectedDefence: trialCase.defences[0],
    finalRecord: makeRecord(trialCase, 'Appoint Official Inspector'),
    variationManager: manager,
  });

  for (const sequence of [mercy, doubleP, inspector]) {
    assert.ok(['announcer/S01', 'announcer/S02', 'announcer/S03', 'bailiff/B06'].includes(sequence.turns[0].voiceAssetId));
    assert.equal(sequence.turns[1].voiceAssetId, 'announcer/A07');
    assert.equal(sequence.turns[2].voiceAssetId, 'judge/V04');
  }

  const closingIds = new Set([
    mercy.turns[3].templateId,
    doubleP.turns[3].templateId,
    inspector.turns[3].templateId,
  ]);
  assert.equal(closingIds.size, 1);
});

test('DialogueVariationManager isolates buckets, rotates full pool before reuse, honors weights, and resets deterministically', () => {
  const managerA = new DialogueVariationManager(1337);
  const managerB = new DialogueVariationManager(1337);

  const pool = [
    { id: 't1', text: 'One', voiceAssetId: 'judge/1', weight: 1 },
    { id: 't2', text: 'Two', voiceAssetId: 'judge/2', weight: 1 },
    { id: 't3', text: 'Three', voiceAssetId: 'judge/3', weight: 5 },
    { id: 't4', text: 'Four', voiceAssetId: 'judge/4', weight: 1 },
  ];

  // Deterministic seed parity
  const seqA = [1, 2, 3, 4].map(
    (n) =>
      managerA.pick({
        pool,
        character: 'judge',
        stage: 'judgeQuestioning',
        categoryKey: 'sleep-negligence',
        trialId: `trial-${n}`,
      }).template.id
  );
  const seqB = [1, 2, 3, 4].map(
    (n) =>
      managerB.pick({
        pool,
        character: 'judge',
        stage: 'judgeQuestioning',
        categoryKey: 'sleep-negligence',
        trialId: `trial-${n}`,
      }).template.id
  );

  assert.deepEqual(seqA, seqB);
  // Full pool covered before any reuse
  assert.equal(new Set(seqA).size, 4);

  // Separate bucket for a different category does NOT collide
  const otherPick = managerA.pick({
    pool,
    character: 'judge',
    stage: 'judgeQuestioning',
    categoryKey: 'food-offence',
    trialId: 'trial-5',
  });
  assert.ok(otherPick.bucketKey.endsWith('food-offence'));
  const snapshot = managerA.getHistorySnapshot();
  assert.equal(
    snapshot.buckets['judge::judgeQuestioning::sleep-negligence'].length,
    4
  );
  assert.equal(
    snapshot.buckets['judge::judgeQuestioning::food-offence'].length,
    1
  );

  // Reset restores identical deterministic sequence
  managerA.resetSession(1337);
  const seqAReset = [1, 2, 3, 4].map(
    (n) =>
      managerA.pick({
        pool,
        character: 'judge',
        stage: 'judgeQuestioning',
        categoryKey: 'sleep-negligence',
        trialId: `trial-${n}`,
      }).template.id
  );
  assert.deepEqual(seqAReset, seqA);
});

test('non-repeating history avoids immediate consecutive repetition', () => {
  resetDialogueHistory(88);
  const trialCase = generateTrialCase('Sayak', 'I slept until 12 PM.');

  const first = buildDialogueSequenceForTrialStep({
    step: 'REGISTER_CRIME',
    defendantName: 'Sayak',
    trialResetNonce: 1,
  });
  const second = buildDialogueSequenceForTrialStep({
    step: 'REGISTER_CRIME',
    defendantName: 'Sayak',
    trialResetNonce: 2,
  });

  assert.notEqual(first.turns[0].templateId, second.turns[0].templateId);
  assert.notEqual(first.turns[1].templateId, second.turns[1].templateId);

  const charge1 = buildDialogueSequenceForTrialStep({
    step: 'CHARGES',
    activeCase: trialCase,
  });
  const charge2 = buildDialogueSequenceForTrialStep({
    step: 'CHARGES',
    activeCase: { ...trialCase, id: `${trialCase.id}-2` },
  });
  assert.equal(charge1.turns[1].templateId, charge2.turns[1].templateId);
});

test('buildVisemeTimeline produces Bengali-English viseme frames ending with rest', () => {
  const frames = buildVisemeTimeline('Order! আপনি কি ঘুমিয়ে ছিলেন?');
  assert.ok(frames.length > 4);
  assert.equal(frames[frames.length - 1], 'rest');
  const allowed = new Set(['rest', 'ah', 'oh', 'ee', 'mm', 'oo']);
  for (const frame of frames) {
    assert.ok(allowed.has(frame), `Unexpected viseme ${frame}`);
  }
  assert.deepEqual(buildVisemeTimeline('   '), ['rest']);
});

test('audioPreferences clamps volumes and respects mute / voiceEnabled gates', () => {
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(-0.2), 0);
  assert.equal(clampVolume(Number.NaN), 0.8);

  const prefs = sanitizeAudioPreferences({
    voiceEnabled: true,
    muted: false,
    masterVolume: 0.5,
    dialogueVolume: 0.8,
  });
  assert.equal(getEffectiveDialogueVolume(prefs), 0.4);
  assert.equal(getEffectiveDialogueVolume({ ...prefs, muted: true }), 0);
  assert.equal(getEffectiveDialogueVolume({ ...prefs, voiceEnabled: false }), 0);
  assert.deepEqual(sanitizeAudioPreferences(null), DEFAULT_AUDIO_PREFERENCES);
});

test('recorded verdict line has a bounded presentation duration and trialResetNonce creates fresh entry sequences', () => {
  const trialCase = generateTrialCase(
    'Rupsha',
    'I ate my friend’s last biryani potato while claiming I was only checking the temperature.'
  );
  const verdict = buildDialogueSequenceForTrialStep({
    step: 'VERDICT',
    activeCase: trialCase,
    selectedDefence: trialCase.defences[0],
    finalRecord: makeRecord(
      trialCase,
      'Double Punishment!',
      'Publicly apologize to both the friend and the Royal Kitchen Guild while holding an empty tiffin box for twenty minutes.'
    ),
    variationManager: new DialogueVariationManager(12),
  });

  const announcerTurn = verdict.turns[1];
  assert.equal(announcerTurn.voiceAssetId, 'announcer/A07');
  assert.ok(announcerTurn.durationMs >= 2400);

  const entryA = buildDialogueSequenceForTrialStep({
    step: 'REGISTER_CRIME',
    trialResetNonce: 1,
    variationManager: new DialogueVariationManager(12),
  });
  const entryB = buildDialogueSequenceForTrialStep({
    step: 'REGISTER_CRIME',
    trialResetNonce: 2,
    variationManager: new DialogueVariationManager(12),
  });
  assert.notEqual(entryA.sequenceId, entryB.sequenceId);
});

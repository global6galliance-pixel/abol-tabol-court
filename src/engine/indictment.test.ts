import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildVerdictRecord,
  generateTrialCase,
  getSupportedOffenceSummary,
} from './comedyEngine';
import { ALL_STATUTES, CrimeCategoryId, STATUTE_REGISTRY } from './statutes';
import {
  buildDialogueSequenceForTrialStep,
  DialogueVariationManager,
} from '../dialogue/dialogueEngine';

const VALID_SECTION_CODES = new Set(ALL_STATUTES.map((s) => s.sectionCode));
const FORBIDDEN_FABRICATED_CODES = ['Section 19-K', 'Section 77-H'];

interface ScenarioExpectation {
  id: number;
  crime: string;
  expectedCategory: CrimeCategoryId;
  expectRelated?: CrimeCategoryId;
  expectNoRelated?: boolean;
  expectNegationExcluded?: boolean;
}

const SEVENTEEN_SCENARIOS: ScenarioExpectation[] = [
  { id: 1, crime: 'I slept until noon.', expectedCategory: 'sleep-negligence' },
  { id: 2, crime: 'I ignored 10 morning alarms.', expectedCategory: 'alarm-negligence' },
  { id: 3, crime: "I ate my friend's biryani without permission.", expectedCategory: 'food-offence' },
  { id: 4, crime: 'I did not study before my exam tomorrow.', expectedCategory: 'academic-negligence' },
  { id: 5, crime: 'I said I am 5 minutes away but arrived late again.', expectedCategory: 'time-management' },
  { id: 6, crime: 'I kept scrolling reels on my mobile phone for 4 hours.', expectedCategory: 'digital-addiction' },
  { id: 7, crime: 'I postponed my important assignment for two weeks.', expectedCategory: 'procrastination' },
  { id: 8, crime: "I ignored my friend's messages on Seen for 3 days.", expectedCategory: 'social-negligence' },
  { id: 9, crime: 'I left dirty dishes in the sink instead of cleaning the room.', expectedCategory: 'household-offence' },
  { id: 10, crime: 'I watched 8 episodes of a Netflix series instead of working.', expectedCategory: 'entertainment-offence' },
  { id: 11, crime: 'I drank 7 cups of cha before lunch.', expectedCategory: 'cha-addiction', expectNoRelated: true },
  { id: 12, crime: 'I opened the refrigerator 6 times without taking anything.', expectedCategory: 'fridge-staring' },
  {
    id: 13,
    crime: 'I ignored my alarm and slept until 12 PM.',
    expectedCategory: 'sleep-negligence',
    expectRelated: 'alarm-negligence',
  },
  {
    id: 14,
    crime: 'আমি দুপুর ১২টা পর্যন্ত ঘুমিয়ে ছিলাম।',
    expectedCategory: 'sleep-negligence',
  },
  {
    id: 15,
    crime: 'আমি বন্ধুর biryani না বলে খেয়ে নিয়েছি।',
    expectedCategory: 'food-offence',
  },
  {
    id: 16,
    crime: "I did not eat my friend's food.",
    expectedCategory: 'general-mischief',
    expectNegationExcluded: true,
  },
  {
    id: 17,
    crime: 'I alphabetized my pebbles by enthusiasm.',
    expectedCategory: 'general-mischief',
  },
];

test('all 17 required scenarios produce valid, evidence-based three-count indictments with zero fabricated charges', () => {
  const manager = new DialogueVariationManager(20261220);

  for (const sc of SEVENTEEN_SCENARIOS) {
    const trialCase = generateTrialCase('Sayan', sc.crime);

    // Handle multi-action pair where alarm & sleep may trade primary/secondary order
    if (sc.id === 13 && sc.expectRelated) {
      const pair = [
        trialCase.categoryId,
        ...trialCase.additionalSections.map((s) => s.categoryId),
      ];
      assert.ok(
        pair.includes(sc.expectedCategory) && pair.includes(sc.expectRelated),
        `Scenario ${sc.id} expected both ${sc.expectedCategory} and ${sc.expectRelated}, got ${pair.join(', ')}`
      );
    } else {
      assert.equal(
        trialCase.categoryId,
        sc.expectedCategory,
        `Scenario ${sc.id} ("${sc.crime}") expected ${sc.expectedCategory}, got ${trialCase.categoryId}`
      );
    }

    // Must always present exactly 3 numbered cards
    assert.deepEqual(
      trialCase.indictmentCounts.map((c) => c.countNumber),
      ['COUNT I', 'COUNT II', 'COUNT III'],
      `Scenario ${sc.id} must produce COUNT I, II, III`
    );

    const primaryStatute = STATUTE_REGISTRY[trialCase.categoryId];
    const allowedRelated = new Set(primaryStatute.relatedSections);
    const seenOffenceCodes = new Set<string>();

    for (const count of trialCase.indictmentCounts) {
      // Every section code used must come strictly from STATUTE_REGISTRY
      assert.ok(
        VALID_SECTION_CODES.has(count.underSectionCode),
        `Scenario ${sc.id} invalid underSectionCode: ${count.underSectionCode}`
      );
      for (const fake of FORBIDDEN_FABRICATED_CODES) {
        assert.ok(
          !count.chargeTitle.includes(fake) &&
            !count.explanation.includes(fake) &&
            count.sectionCode !== fake,
          `Scenario ${sc.id} leaked forbidden fabricated code ${fake}`
        );
      }

      if (count.kind === 'primary-offence') {
        assert.equal(count.sectionCode, primaryStatute.sectionCode);
        seenOffenceCodes.add(count.sectionCode);
      } else if (count.kind === 'related-offence') {
        assert.ok(count.sectionCode && VALID_SECTION_CODES.has(count.sectionCode));
        assert.ok(
          allowedRelated.has(count.categoryId),
          `Scenario ${sc.id} related count ${count.categoryId} not permitted by ${primaryStatute.categoryId}`
        );
        assert.ok(
          !seenOffenceCodes.has(count.sectionCode),
          `Scenario ${sc.id} duplicated offence code ${count.sectionCode}`
        );
        seenOffenceCodes.add(count.sectionCode);
      } else {
        // Honest particular: no independent section code, clearly tied to primary
        assert.equal(count.sectionCode, null);
        assert.equal(count.underSectionCode, primaryStatute.sectionCode);
        assert.match(count.explanation.toLowerCase(), /not a separate crime/);
      }

      assert.ok(count.supportingEvidence.length > 0);
    }

    if (sc.expectNoRelated) {
      assert.equal(
        trialCase.additionalSections.length,
        0,
        `Scenario ${sc.id} ("${sc.crime}") should not add spurious related sections, got ${trialCase.additionalSections.map((s) => s.sectionCode).join(', ')}`
      );
    }

    if (sc.expectNegationExcluded) {
      assert.equal(trialCase.additionalSections.length, 0);
      assert.ok(
        trialCase.indictmentCounts.some((c) =>
          c.chargeTitle.toLowerCase().includes('negated')
        ),
        `Scenario ${sc.id} should note excluded negated action explicitly`
      );
    }

    // Charges dialogue aligns with actual indictment and includes Bengali
    const chargesSeq = buildDialogueSequenceForTrialStep({
      step: 'CHARGES',
      defendantName: 'Sayan',
      activeCase: trialCase,
      variationManager: manager,
    });
    assert.ok(chargesSeq.turns.some((t) => /[\u0980-\u09FF]/.test(t.text)));
    const relatedCounts = trialCase.indictmentCounts.filter(
      (c) => c.kind === 'related-offence' && c.sectionCode
    );
    if (relatedCounts.length > 0) {
      assert.ok(
        trialCase.indictmentCounts.some((count) => count.sectionCode === relatedCounts[0].sectionCode),
        `Scenario ${sc.id} indictment UI should retain ${relatedCounts[0].sectionCode}`
      );
      assert.ok(chargesSeq.turns[1].voiceAssetId.startsWith('judge/J'));
      assert.equal(chargesSeq.turns[1].canUsePrerecordedAudio, true);
    }

    // Verdict & certificate record carry identical statutes and honest summary
    const record = buildVerdictRecord({
      activeCase: trialCase,
      selectedDefence: trialCase.defences[0],
      juryVotes: { mercy: 1, doublePunishment: 10, makeInspector: 2 },
    });
    assert.equal(record.sectionCode, trialCase.sectionCode);
    assert.deepEqual(record.indictmentCounts, trialCase.indictmentCounts);
    assert.equal(record.additionalSections?.length, trialCase.additionalSections.length);
    const expectedSummary = getSupportedOffenceSummary(
      trialCase.sectionCode,
      trialCase.additionalSections
    );
    assert.ok(record.verdictSummary?.includes(expectedSummary));
  }
});

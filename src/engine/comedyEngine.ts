import { ALL_STATUTES, DefenceOption, getStatuteByCategory } from './statutes';
import {
  AdditionalChargeCitation,
  GeneratedTrialCase,
  IndictmentCount,
  IndictmentCountKind,
  generateTrialCaseFromInput,
} from './trialContentGenerator';
import {
  CompletedCaseRecord,
  JuryVotes,
  JuryChoice,
  VerdictOutcome,
  VERDICT_TITLES,
  buildVerdictRecord,
  getJuryMajorityLabel,
  getSupportedOffenceSummary,
} from './verdictEngine';

export type {
  AdditionalChargeCitation,
  CompletedCaseRecord,
  DefenceOption,
  GeneratedTrialCase,
  IndictmentCount,
  IndictmentCountKind,
  JuryVotes,
  JuryChoice,
  VerdictOutcome,
};
export {
  VERDICT_TITLES,
  buildVerdictRecord,
  getJuryMajorityLabel,
  getSupportedOffenceSummary,
};

export interface CrimeLawProfile {
  categoryId: string;
  categoryLabel: string;
  keywords: string[];
  sectionCode: string;
  actTitle: string;
  chargeTitle: string;
  scandalHeadline: string;
  narratorAnnouncement: string;
  lawExplanation: string;
  gravity: string;
  exampleCrime: string;
  defences: DefenceOption[];
  punishments: string[];
}

export const SUGGESTED_CRIMES: string[] = [
  'I slept until 12 PM.',
  "I ate my friend's food without asking.",
  'I ignored my alarm.',
  'I started studying one day before the exam.',
  'I said "I\'m coming" but arrived an hour late.',
  'I opened the fridge 5 times expecting new food.',
  'I drank 6 cups of cha before noon.',
  'I left my friend on Seen for 3 days.',
];

/**
 * Mapped directly from the single authoritative STATUTE_REGISTRY so
 * legacy consumers always stay 100% synchronized with the Statute Book.
 */
export const CRIME_LAW_PROFILES: CrimeLawProfile[] = ALL_STATUTES.map(
  (statute) => ({
    categoryId: statute.categoryId,
    categoryLabel: statute.categoryLabel,
    keywords: [],
    sectionCode: statute.sectionCode,
    actTitle: statute.actTitle,
    chargeTitle: statute.chargeTitle,
    scandalHeadline: statute.scandalHeadline,
    narratorAnnouncement: statute.narratorAnnouncement,
    lawExplanation: statute.lawExplanation,
    gravity: statute.gravity,
    exampleCrime: statute.exampleCrime,
    defences: statute.defences,
    punishments: statute.punishments,
  })
);

export function generateTrialCase(
  defendantNameRaw: string,
  rawCrimeInput: string
): GeneratedTrialCase {
  return generateTrialCaseFromInput(defendantNameRaw, rawCrimeInput);
}

const sleepStatute = getStatuteByCategory('sleep-negligence');
const foodStatute = getStatuteByCategory('food-offence');
const timeStatute = getStatuteByCategory('time-management');

export const INITIAL_HALL_OF_SHAME: CompletedCaseRecord[] = [
  {
    id: 'seed-1',
    caseNumber: 'AT-2026-108',
    defendantName: 'Anirban Sen',
    rawCrime: 'I slept until 12 PM on a Monday.',
    categoryId: sleepStatute.categoryId,
    sectionCode: sleepStatute.sectionCode,
    actTitle: sleepStatute.actTitle,
    chargeTitle: sleepStatute.chargeTitle,
    selectedDefenceId: sleepStatute.defences[0].id,
    selectedDefence: sleepStatute.defences[0].argument,
    judgeReaction: sleepStatute.defences[0].judgeReaction,
    juryMajority: 'Double Punishment!',
    verdictTitle: 'GUILTY OF EXTREME NONSENSE',
    punishment: sleepStatute.punishments[1],
    timestamp: '18 Dec 2026',
  },
  {
    id: 'seed-2',
    caseNumber: 'AT-2026-214',
    defendantName: 'Rupsha Chatterjee',
    rawCrime: "I ate my friend's biryani potato without asking.",
    categoryId: foodStatute.categoryId,
    sectionCode: foodStatute.sectionCode,
    actTitle: foodStatute.actTitle,
    chargeTitle: foodStatute.chargeTitle,
    selectedDefenceId: foodStatute.defences[0].id,
    selectedDefence: foodStatute.defences[0].argument,
    judgeReaction: foodStatute.defences[0].judgeReaction,
    juryMajority: 'Appoint Official Inspector',
    verdictTitle: 'ABSOLUTELY GUILTY (NO MERCY)',
    punishment: foodStatute.punishments[0],
    timestamp: '18 Dec 2026',
  },
  {
    id: 'seed-3',
    caseNumber: 'AT-2026-309',
    defendantName: 'Soumyadeep Das',
    rawCrime: 'I said "5 minutes, almost at Salt Lake gate" while still in bed.',
    categoryId: timeStatute.categoryId,
    sectionCode: timeStatute.sectionCode,
    actTitle: timeStatute.actTitle,
    chargeTitle: timeStatute.chargeTitle,
    selectedDefenceId: timeStatute.defences[1].id,
    selectedDefence: timeStatute.defences[1].argument,
    judgeReaction: timeStatute.defences[1].judgeReaction,
    juryMajority: 'Double Punishment!',
    verdictTitle: 'GUILTY BEYOND ANY LOGICAL DOUBT',
    punishment: timeStatute.punishments[0],
    timestamp: '19 Dec 2026',
  },
];

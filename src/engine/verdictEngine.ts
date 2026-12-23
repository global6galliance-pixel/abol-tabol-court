import {
  CrimeCategoryId,
  CrimeSeverity,
  DefenceOption,
} from './statutes';
import {
  AdditionalChargeCitation,
  GeneratedTrialCase,
  IndictmentCount,
} from './trialContentGenerator';

export interface JuryVotes {
  mercy: number;
  doublePunishment: number;
  makeInspector: number;
}

export type JuryChoice =
  | 'Strict Jury'
  | 'Appoint Official Inspector'
  | 'Mercy Requested';

export type VerdictOutcome =
  | 'guilty'
  | 'mercy'
  | 'investigation'
  | 'acquitted';

export interface CompletedCaseRecord {
  id: string;
  caseNumber: string;
  defendantName: string;
  rawCrime: string;
  categoryId?: CrimeCategoryId;
  sectionCode: string;
  actTitle: string;
  chargeTitle: string;
  additionalSections?: AdditionalChargeCitation[];
  indictmentCounts?: IndictmentCount[];
  severity?: CrimeSeverity;
  selectedDefenceId?: string;
  selectedDefence: string;
  judgeReaction: string;
  juryMajority: string;
  verdictOutcome?: VerdictOutcome;
  verdictTitle: string;
  verdictSummary?: string;
  punishment: string;
  timestamp: string;
}

export const VERDICT_TITLES: string[] = [
  'GUILTY OF EXTREME NONSENSE',
  'ABSOLUTELY GUILTY (NO MERCY)',
  'GUILTY BEYOND ANY LOGICAL DOUBT',
  'CONVICTED BY ROYAL CHUCKLE',
];

export function getJuryMajorityLabel(juryVotes: JuryVotes): string {
  const entries: [string, number][] = [
    ['Mercy Requested', juryVotes.mercy],
    ['Strict Jury', juryVotes.doublePunishment],
    ['Appoint Official Inspector', juryVotes.makeInspector],
  ];
  entries.sort((a, b) => b[1] - a[1]);
  const winner = entries[0];
  if (!winner || winner[1] <= 0) return 'Appoint Official Inspector';
  return winner[0];
}

function evidenceIsEstablished(activeCase: GeneratedTrialCase): boolean {
  if (activeCase.analysis.isFallback || activeCase.analysis.needsClarification) {
    return false;
  }
  if (activeCase.categoryId === 'general-mischief') return false;
  if (activeCase.analysis.confidence < 0.5) return false;

  const primary = activeCase.analysis.scores.find(
    (score) => score.categoryId === activeCase.categoryId
  );
  const positiveEvidence = primary?.matchedEvidence.some(
    (term) =>
      !term.startsWith('negated:') &&
      !term.startsWith('not:')
  );
  return Boolean(positiveEvidence);
}

function normalizeJuryChoice(
  juryChoice: JuryChoice | undefined,
  juryVotes: JuryVotes
): JuryChoice {
  if (juryChoice === 'Strict Jury') return juryChoice;
  if (juryChoice === 'Appoint Official Inspector') return juryChoice;
  if (juryChoice === 'Mercy Requested') return juryChoice;

  const label = getJuryMajorityLabel(juryVotes);
  if (label === 'Mercy Requested') return 'Mercy Requested';
  if (label === 'Double Punishment!' || label === 'Strict Jury') {
    return 'Strict Jury';
  }
  return 'Appoint Official Inspector';
}

export function getSupportedOffenceSummary(
  sectionCode: string,
  additionalSections: AdditionalChargeCitation[] = []
): string {
  const offenceCount = 1 + additionalSections.length;
  if (additionalSections.length === 0) {
    return `1 supported offence (${sectionCode})`;
  }
  const codes = [sectionCode, ...additionalSections.map((s) => s.sectionCode)];
  return `${offenceCount} supported offences (${codes.join(', ')})`;
}

export function buildVerdictRecord(params: {
  activeCase: GeneratedTrialCase;
  selectedDefence: DefenceOption;
  juryVotes: JuryVotes;
  juryChoice?: JuryChoice;
  verdictTitleOverride?: string;
  punishmentIndex?: number;
}): CompletedCaseRecord {
  const {
    activeCase,
    selectedDefence,
    juryVotes,
    juryChoice,
    verdictTitleOverride,
    punishmentIndex,
  } = params;

  const majority = normalizeJuryChoice(juryChoice, juryVotes);
  const evidenceEstablished = evidenceIsEstablished(activeCase);
  const baseIdx =
    punishmentIndex !== undefined
      ? Math.abs(punishmentIndex) % activeCase.punishmentPool.length
      : Math.floor(Math.random() * activeCase.punishmentPool.length);
  const basePunishment = activeCase.punishmentPool[baseIdx] ??
    'One ceremonial tea-time probation before the Royal Bench.';

  let verdictOutcome: VerdictOutcome;
  let verdictTitle: string;
  let punishment: string;
  let verdictSummary: string;

  if (!evidenceEstablished) {
    const offenceSummary = getSupportedOffenceSummary(
      activeCase.sectionCode,
      activeCase.additionalSections
    );
    if (majority === 'Mercy Requested') {
      verdictOutcome = 'acquitted';
      verdictTitle = verdictTitleOverride ?? 'ACQUITTED FOR INSUFFICIENT EVIDENCE';
      punishment = 'No punishment; immediate conditional release with a royal warning.';
      verdictSummary = `No sufficiently supported offence was established. ${offenceSummary}. Mercy is granted and the accused is acquitted. Jury sentiment: ${majority}.`;
    } else if (majority === 'Appoint Official Inspector') {
      verdictOutcome = 'investigation';
      verdictTitle = verdictTitleOverride ?? 'INVESTIGATION REQUIRED';
      punishment = 'No punishment while the Official Inspector gathers evidence and reviews the alleged act.';
      verdictSummary = `The record is insufficient for conviction: ${offenceSummary}. The Court appoints an inspector for further investigation. Jury sentiment: ${majority}.`;
    } else {
      verdictOutcome = 'acquitted';
      verdictTitle = verdictTitleOverride ?? 'DISMISSED — INSUFFICIENT EVIDENCE';
      punishment = 'No punishment; the strict Bench cannot convict without supported evidence.';
      verdictSummary = `The strict interpretation found no adequately supported offence: ${offenceSummary}. The charge is dismissed. Jury sentiment: ${majority}.`;
    }
  } else if (majority === 'Mercy Requested') {
    verdictOutcome = 'mercy';
    verdictTitle =
      verdictTitleOverride ??
      (selectedDefence.tone === 'earnest' ||
      selectedDefence.tone === 'diplomatic'
        ? 'GUILTY, BUT MERCY GRANTED'
        : 'CONDITIONALLY MERCIFUL VERDICT');
    punishment = `${basePunishment} (Reduced by royal mercy, with one comforting cup of ginger cha.)`;
    verdictSummary = `Guilt is supported on ${getSupportedOffenceSummary(
      activeCase.sectionCode,
      activeCase.additionalSections
    )}, but the Bench grants leniency. Jury sentiment: ${majority}.`;
  } else if (majority === 'Appoint Official Inspector') {
    verdictOutcome = 'investigation';
    verdictTitle =
      verdictTitleOverride ?? 'GUILTY — INSPECTOR ASSIGNED';
    punishment = `${basePunishment} — Plus a 48-hour honorary Inspector duty to verify the exact scale of nonsense.`;
    verdictSummary = `Convicted on ${getSupportedOffenceSummary(
      activeCase.sectionCode,
      activeCase.additionalSections
    )}. The Court adds an inspection appointment as a consequence. Jury sentiment: ${majority}.`;
  } else {
    verdictOutcome = 'guilty';
    verdictTitle =
      verdictTitleOverride ??
      'GUILTY UNDER STRICT JURY INTERPRETATION';
    punishment = `${basePunishment} (Doubled and made extra ridiculous by the Strict Jury.)`;
    verdictSummary = `Convicted on ${getSupportedOffenceSummary(
      activeCase.sectionCode,
      activeCase.additionalSections
    )} under a strict interpretation. Jury sentiment: ${majority}.`;
  }

  return {
    id: activeCase.id,
    caseNumber: activeCase.caseNumber,
    defendantName: activeCase.defendantName,
    rawCrime: activeCase.rawCrime,
    categoryId: activeCase.categoryId,
    sectionCode: activeCase.sectionCode,
    actTitle: activeCase.actTitle,
    chargeTitle: activeCase.chargeTitle,
    additionalSections: activeCase.additionalSections,
    indictmentCounts: activeCase.indictmentCounts,
    severity: activeCase.severity,
    selectedDefenceId: selectedDefence.id,
    selectedDefence: selectedDefence.argument,
    judgeReaction: selectedDefence.judgeReaction,
    juryMajority: majority,
    verdictOutcome,
    verdictTitle,
    verdictSummary,
    punishment,
    timestamp: activeCase.timestamp,
  };
}

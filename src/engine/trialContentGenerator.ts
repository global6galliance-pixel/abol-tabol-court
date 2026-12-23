import {
  CrimeAnalysisResult,
  analyzeCrime,
} from './crimeAnalyzer';
import { buildTrialDefences } from './defenceGenerator';
import {
  CrimeCategoryId,
  CrimeSeverity,
  DefenceOption,
  StatuteDefinition,
  getStatuteByCategory,
  getValidRelatedStatutes,
} from './statutes';

export interface AdditionalChargeCitation {
  categoryId: CrimeCategoryId;
  sectionCode: string;
  actTitle: string;
  chargeTitle: string;
}

export type IndictmentCountKind =
  | 'primary-offence'
  | 'related-offence'
  | 'particular';

export interface IndictmentCount {
  countNumber: 'COUNT I' | 'COUNT II' | 'COUNT III';
  kind: IndictmentCountKind;
  classificationLabel: string;
  categoryId: CrimeCategoryId;
  /** Real statute section code when this count is an independent offence; null when it is a particular under the primary statute. */
  sectionCode: string | null;
  /** Statute under which this offence or particular is filed (always from statutes.ts). */
  underSectionCode: string;
  actTitle: string;
  chargeTitle: string;
  explanation: string;
  supportingEvidence: string;
}

export interface GeneratedTrialCase {
  id: string;
  caseNumber: string;
  defendantName: string;
  rawCrime: string;
  categoryId: CrimeCategoryId;
  categoryLabel: string;
  sectionCode: string;
  actTitle: string;
  chargeTitle: string;
  additionalSections: AdditionalChargeCitation[];
  indictmentCounts: IndictmentCount[];
  scandalHeadline: string;
  narratorAnnouncement: string;
  lawExplanation: string;
  gravity: string;
  severity: CrimeSeverity;
  analysis: CrimeAnalysisResult;
  defences: DefenceOption[];
  punishmentPool: string[];
  timestamp: string;
}

function formatQuotedCrime(rawCrime: string): string {
  const cleaned = rawCrime.trim().replace(/^["']|["']$/g, '');
  return cleaned.length > 90 ? `${cleaned.slice(0, 87)}...` : cleaned;
}

function buildContextualDetailsClause(analysis: CrimeAnalysisResult): string {
  const { target, objectOrActivity, quantity, timeReference, context } =
    analysis.details;
  const bits: string[] = [];
  if (quantity) bits.push(quantity.raw);
  if (objectOrActivity) {
    bits.push(
      target ? `${target}'s ${objectOrActivity}` : objectOrActivity
    );
  } else if (target) {
    bits.push(`involving defendant's ${target}`);
  }
  if (timeReference) bits.push(timeReference);
  if (context) bits.push(`(${context})`);
  return bits.join(' · ');
}

function getScoreBreakdown(
  analysis: CrimeAnalysisResult,
  categoryId: CrimeCategoryId
) {
  return analysis.scores.find((s) => s.categoryId === categoryId);
}

function formatMatchedEvidenceList(terms: string[]): string {
  const unique = Array.from(
    new Set(
      terms
        .map((t) => t.trim())
        .filter((t) => t.length > 0 && !t.startsWith('negated:'))
    )
  );
  if (unique.length === 0) return '';
  return unique.slice(0, 5).map((t) => `“${t}”`).join(', ');
}

function buildParticularCandidates(
  primaryStatute: StatuteDefinition,
  analysis: CrimeAnalysisResult,
  rawCrime: string
): Array<{
  id: string;
  classificationLabel: string;
  chargeTitle: string;
  explanation: string;
  supportingEvidence: string;
}> {
  const { target, objectOrActivity, quantity, timeReference, context, severity } =
    analysis.details;
  const quoted = formatQuotedCrime(rawCrime);
  const candidates: Array<{
    id: string;
    classificationLabel: string;
    chargeTitle: string;
    explanation: string;
    supportingEvidence: string;
  }> = [];

  if (quantity) {
    candidates.push({
      id: 'quantity',
      classificationLabel: 'Particular of Primary Offence',
      chargeTitle: `Documented Scale / Frequency (${quantity.raw})`,
      explanation: `Not a separate crime: records the exact amount or count cited inside the confession under ${primaryStatute.sectionCode}.`,
      supportingEvidence: `Extracted measure: “${quantity.raw}” from “${quoted}”.`,
    });
  }

  if (timeReference) {
    candidates.push({
      id: 'time',
      classificationLabel: 'Particular of Primary Offence',
      chargeTitle: `Temporal Circumstance (${timeReference})`,
      explanation: `Not a separate crime: logs when or how long the conduct occurred strictly as stated by the defendant.`,
      supportingEvidence: `Extracted timing: “${timeReference}”.`,
    });
  }

  if (target || objectOrActivity) {
    const detail =
      target && objectOrActivity
        ? `${target}'s ${objectOrActivity}`
        : objectOrActivity
        ? objectOrActivity
        : `defendant's ${target}`;
    candidates.push({
      id: 'subject-object',
      classificationLabel: 'Particular of Primary Offence',
      chargeTitle: `Affected Subject / Item (${detail})`,
      explanation: `Not a separate crime: identifies the specific person or item explicitly named in the defendant's statement under ${primaryStatute.sectionCode}.`,
      supportingEvidence: `Directly named in confession: “${detail}”.`,
    });
  }

  if (context) {
    candidates.push({
      id: 'context',
      classificationLabel: 'Aggravating Particular',
      chargeTitle: `Manner & Setting (${context})`,
      explanation: `Not a separate crime: notes the specific circumstance surrounding the primary offence without adding an unverified statute.`,
      supportingEvidence: `Extracted context: “${context}”.`,
    });
  }

  // If any negated terms were explicitly excluded (e.g., "I did not eat my friend's food"),
  // show an honest evidentiary exclusion particular rather than inventing a charge.
  const excludedTerms = Array.from(
    new Set(
      analysis.scores.flatMap((s) =>
        s.negatedEvidence
          .filter((item) => item.startsWith('negated:'))
          .map((item) => item.replace(/^negated:/, ''))
      )
    )
  );
  if (excludedTerms.length > 0) {
    candidates.push({
      id: 'negation-guard',
      classificationLabel: 'Evidentiary Safeguard Particular',
      chargeTitle: 'Negated Action Excluded From Prosecution',
      explanation: `Not a separate crime: the Court detected negation and intentionally refused to charge the negated action as an offence.`,
      supportingEvidence: `Excluded negated term${excludedTerms.length > 1 ? 's' : ''}: ${excludedTerms
        .slice(0, 4)
        .map((t) => `“${t}”`)
        .join(', ')}.`,
    });
  }

  if (analysis.isFallback) {
    candidates.push({
      id: 'fallback-note',
      classificationLabel: 'Classification Particular',
      chargeTitle: analysis.needsClarification
        ? 'Insufficient Detail for Specialised Charge'
        : 'No Additional Specialised Statute Supported',
      explanation: `Not a separate crime: no specialised section matched with sufficient evidence, so the Bench kept the docket strictly under ${primaryStatute.sectionCode}.`,
      supportingEvidence: `Statement logged as submitted: “${quoted}” (confidence ${Math.round(
        analysis.confidence * 100
      )}%).`,
    });
  }

  // Final honest factual particulars so the 3-card docket always stays grounded
  // without inventing crimes, quantities, victims, or intentions.
  candidates.push({
    id: 'record-basis',
    classificationLabel: 'Particular of Primary Offence',
    chargeTitle: 'Confessed Conduct on Record',
    explanation: `Not a separate crime: summarizes the sole supported offence under ${primaryStatute.sectionCode} with zero fabricated secondary counts.`,
    supportingEvidence: `Language profile: ${analysis.languageProfile} · Submitted text: “${quoted}”.`,
  });

  candidates.push({
    id: 'severity-note',
    classificationLabel: 'Aggravating Particular',
    chargeTitle: `Bench Severity Assessment (${severity})`,
    explanation: `Not a separate crime: reflects the primary offence's documented severity tier under ${primaryStatute.sectionCode} based on extracted evidence alone.`,
    supportingEvidence: `Primary confidence: ${Math.round(
      analysis.confidence * 100
    )}% · Related offences supported: ${analysis.secondaryCategoryIds.length}.`,
  });

  return candidates;
}

/**
 * Builds an honest, strictly evidence-based 3-count indictment sheet.
 * - COUNT I is always the primary detected statute.
 * - COUNT II is a secondary statute ONLY when genuinely supported and allowed by statutes.ts.
 * - COUNT III is a second supported related statute ONLY when independently supported.
 * Otherwise, Count II / III are explicitly labelled as factual particulars of the primary offence.
 */
export function buildIndictmentCounts(
  primaryStatute: StatuteDefinition,
  relatedStatutes: StatuteDefinition[],
  analysis: CrimeAnalysisResult,
  rawCrime: string
): IndictmentCount[] {
  const quoted = formatQuotedCrime(rawCrime);
  const primaryBreakdown = getScoreBreakdown(analysis, primaryStatute.categoryId);
  const primaryMatched = formatMatchedEvidenceList(
    primaryBreakdown?.matchedEvidence ?? []
  );

  const count1: IndictmentCount = {
    countNumber: 'COUNT I',
    kind: 'primary-offence',
    classificationLabel: 'Primary Offence',
    categoryId: primaryStatute.categoryId,
    sectionCode: primaryStatute.sectionCode,
    underSectionCode: primaryStatute.sectionCode,
    actTitle: primaryStatute.actTitle,
    chargeTitle: primaryStatute.chargeTitle,
    explanation: analysis.isFallback
      ? `No specialised statute matched with sufficient evidence. Filed neutrally under ${primaryStatute.sectionCode} without inventing unrelated charges.`
      : primaryStatute.lawExplanation,
    supportingEvidence: primaryMatched
      ? `Matched evidence: ${primaryMatched} in “${quoted}”.`
      : `Direct confession on record: “${quoted}”.`,
  };

  const particulars = buildParticularCandidates(
    primaryStatute,
    analysis,
    rawCrime
  );
  let nextParticularIdx = 0;

  const pickNextParticular = (
    countNumber: 'COUNT II' | 'COUNT III'
  ): IndictmentCount => {
    const p = particulars[nextParticularIdx] ?? particulars[particulars.length - 1];
    nextParticularIdx += 1;
    return {
      countNumber,
      kind: 'particular',
      classificationLabel: p.classificationLabel,
      categoryId: primaryStatute.categoryId,
      sectionCode: null,
      underSectionCode: primaryStatute.sectionCode,
      actTitle: primaryStatute.actTitle,
      chargeTitle: p.chargeTitle,
      explanation: p.explanation,
      supportingEvidence: p.supportingEvidence,
    };
  };

  const makeRelatedCount = (
    countNumber: 'COUNT II' | 'COUNT III',
    statute: StatuteDefinition
  ): IndictmentCount => {
    const breakdown = getScoreBreakdown(analysis, statute.categoryId);
    const matched = formatMatchedEvidenceList(breakdown?.matchedEvidence ?? []);
    return {
      countNumber,
      kind: 'related-offence',
      classificationLabel: 'Related Offence',
      categoryId: statute.categoryId,
      sectionCode: statute.sectionCode,
      underSectionCode: statute.sectionCode,
      actTitle: statute.actTitle,
      chargeTitle: statute.chargeTitle,
      explanation: `Independently supported related statute connected to ${primaryStatute.sectionCode}. ${statute.lawExplanation}`,
      supportingEvidence: matched
        ? `Independent evidence: ${matched} in “${quoted}”.`
        : `Supported alongside ${primaryStatute.sectionCode} from submitted statement.`,
    };
  };

  const count2 = relatedStatutes[0]
    ? makeRelatedCount('COUNT II', relatedStatutes[0])
    : pickNextParticular('COUNT II');

  const count3 = relatedStatutes[1]
    ? makeRelatedCount('COUNT III', relatedStatutes[1])
    : pickNextParticular('COUNT III');

  return [count1, count2, count3];
}

function buildHeadline(
  baseHeadline: string,
  analysis: CrimeAnalysisResult
): string {
  const { objectOrActivity, target, quantity } = analysis.details;
  if (analysis.primaryCategoryId === 'cha-addiction' && quantity) {
    return `${quantity.raw.toUpperCase()} CONSUMED — CITIZEN BLOODSTREAM UNDER DARJEELING INVESTIGATION!`;
  }
  if (analysis.primaryCategoryId === 'fridge-staring' && quantity) {
    return `FRIDGE DOOR OPENED ${quantity.raw.toUpperCase()} IN HOPES OF MAGICAL FOOD RESPAWN!`;
  }
  if (analysis.primaryCategoryId === 'food-offence' && objectOrActivity) {
    const owner = target ? `${target.toUpperCase()}'S ` : '';
    return `CULINARY HEIST: ${owner}${objectOrActivity.toUpperCase()} VANISHES UNDER MYSTERIOUS CIRCUMSTANCES!`;
  }
  if (analysis.primaryCategoryId === 'social-negligence' && target) {
    return `ROYAL ALERT: ${target.toUpperCase()} LEFT WAITING FOR A REPLY WITHOUT EXPLANATION!`;
  }
  if (analysis.primaryCategoryId === 'household-offence' && objectOrActivity) {
    const qtyPrefix = quantity ? `${quantity.raw.toUpperCase()} OF ` : '';
    return `DOMESTIC ALERT: ${qtyPrefix}${objectOrActivity.toUpperCase()} ABANDONED IN BREACH OF ROYAL ORDER!`;
  }
  return baseHeadline;
}

function buildAnnouncement(
  defendantName: string,
  rawCrime: string,
  baseAnnouncement: string,
  analysis: CrimeAnalysisResult
): string {
  const quoted = formatQuotedCrime(rawCrime);
  const { target, objectOrActivity, quantity, timeReference, context } =
    analysis.details;

  const factualParts: string[] = [];
  if (quantity) factualParts.push(quantity.raw);
  if (objectOrActivity) factualParts.push(objectOrActivity);
  if (target) factualParts.push(`involving their ${target}`);
  if (timeReference) factualParts.push(timeReference);
  if (context) factualParts.push(context);

  const summaryNote =
    factualParts.length > 0
      ? ` Logged case details: ${factualParts.join(', ')}.`
      : '';

  if (analysis.needsClarification) {
    return `Hear ye! ${defendantName} submitted a remarkably brief confession (“${quoted}”). Until further evidence arrives, the Court safely files this under Miscellaneous Nonsense.`;
  }

  return `${baseAnnouncement} The accused, ${defendantName}, confessed: “${quoted}”.${summaryNote}`;
}

function buildChargeTitle(
  baseChargeTitle: string,
  analysis: CrimeAnalysisResult
): string {
  const detailsClause = buildContextualDetailsClause(analysis);
  if (!detailsClause) return baseChargeTitle;
  return `${baseChargeTitle} [${detailsClause}]`;
}

function buildLawExplanation(
  baseExplanation: string,
  analysis: CrimeAnalysisResult,
  additionalSections: AdditionalChargeCitation[]
): string {
  const extras =
    additionalSections.length > 0
      ? ` Related secondary citation: ${additionalSections
          .map((s) => `${s.sectionCode} (${s.actTitle})`)
          .join('; ')}.`
      : '';
  if (analysis.isFallback) {
    return `${baseExplanation} Because no specialised statute matched with sufficient certainty, the Bench avoided unrelated charges and applied this neutral clause.${extras}`;
  }
  return `${baseExplanation}${extras}`;
}

export function generateTrialCaseFromAnalysis(
  defendantNameRaw: string,
  analysis: CrimeAnalysisResult
): GeneratedTrialCase {
  const defendantName = defendantNameRaw.trim() || 'Anonymous Citizen';
  const rawCrime =
    analysis.rawCrime.trim() || 'I smiled suspiciously while doing nothing.';

  const primaryStatute = getStatuteByCategory(analysis.primaryCategoryId);
  const relatedStatutes = getValidRelatedStatutes(
    primaryStatute.categoryId,
    analysis.secondaryCategoryIds,
    2
  );
  const additionalSections: AdditionalChargeCitation[] = relatedStatutes.map(
    (s) => ({
      categoryId: s.categoryId,
      sectionCode: s.sectionCode,
      actTitle: s.actTitle,
      chargeTitle: s.chargeTitle,
    })
  );

  const indictmentCounts = buildIndictmentCounts(
    primaryStatute,
    relatedStatutes,
    analysis,
    rawCrime
  );

  const randomNum = Math.floor(100 + Math.random() * 899);
  const caseNumber = `AT-2026-${randomNum}`;

  return {
    id: `case-${Date.now()}-${randomNum}`,
    caseNumber,
    defendantName,
    rawCrime,
    categoryId: primaryStatute.categoryId,
    categoryLabel: primaryStatute.categoryLabel,
    sectionCode: primaryStatute.sectionCode,
    actTitle: primaryStatute.actTitle,
    chargeTitle: buildChargeTitle(primaryStatute.chargeTitle, analysis),
    additionalSections,
    indictmentCounts,
    scandalHeadline: buildHeadline(primaryStatute.scandalHeadline, analysis),
    narratorAnnouncement: buildAnnouncement(
      defendantName,
      rawCrime,
      primaryStatute.narratorAnnouncement,
      analysis
    ),
    lawExplanation: buildLawExplanation(
      primaryStatute.lawExplanation,
      analysis,
      additionalSections
    ),
    gravity: primaryStatute.gravity,
    severity: analysis.details.severity,
    analysis,
    defences: buildTrialDefences(primaryStatute, analysis, rawCrime),
    punishmentPool: primaryStatute.punishments,
    timestamp: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  };
}

export function generateTrialCaseFromInput(
  defendantNameRaw: string,
  rawCrimeInput: string
): GeneratedTrialCase {
  const safeInput =
    rawCrimeInput.trim() || 'I smiled suspiciously while doing nothing.';
  const analysis = analyzeCrime(safeInput);
  return generateTrialCaseFromAnalysis(defendantNameRaw, analysis);
}

/**
 * Student Wellbeing loader + small-cell suppression.
 *
 * Frontend-only: returns the sample survey data from lib/content/wellbeing.ts.
 * A real build would query `survey_aggregates` for the org + current period.
 */
import {
  sampleAggregates,
  samplePeriod,
  sampleSchoolName,
  MEASURE_LABELS,
  MEASURE_SHORT,
  type SurveyAggregate,
  type SurveyPeriod,
  type BreakdownDimension,
} from "@/lib/content/wellbeing";

/**
 * Minimum respondents before a statistic may be shown. Any figure based on
 * fewer than this is suppressed (rendered as "—") to protect minors' privacy.
 *
 * NOTE: the reference project (rsi-flourishing-v2) specifies NO suppression
 * threshold — its only respondent rule is `response_count >= 1`. We therefore
 * DEFAULT to 10 here as a privacy safeguard for small groups of students.
 */
export const SUPPRESSION_THRESHOLD = 10;

export function isSuppressed(responseCount: number, threshold = SUPPRESSION_THRESHOLD): boolean {
  return responseCount < threshold;
}

export const SUPPRESSION_LABEL = `Suppressed — fewer than ${SUPPRESSION_THRESHOLD} responses`;

export interface DomainScore {
  key: string;
  label: string;
  short: string; // compact label for the radar axes
  value: number;
  responseCount: number;
  suppressed: boolean;
}

export interface BreakdownGroup {
  dimension: BreakdownDimension;
  value: string; // "Grade 6"
  responseCount: number;
  suppressed: boolean;
  index: number | null; // mean flourishing score, null when suppressed
  domains: DomainScore[];
}

export interface BreakdownView {
  dimension: BreakdownDimension;
  label: string; // "By grade"
  groups: BreakdownGroup[];
}

export interface WellbeingSnapshot {
  isDemo: boolean;
  school: string;
  period: SurveyPeriod;
  threshold: number;
  respondents: number; // school-wide n
  flourishing: DomainScore[];
  community: DomainScore[];
  strengths: DomainScore[];
  flourishingIndex: number; // mean of school-wide flourishing (n is high, never suppressed)
  communityIndex: number;
  lowestDomain: DomainScore | null;
  breakdowns: BreakdownView[];
}

function toDomainScore(a: SurveyAggregate): DomainScore {
  return {
    key: a.measureKey,
    label: MEASURE_LABELS[a.measureKey] ?? a.measureKey,
    short: MEASURE_SHORT[a.measureKey] ?? MEASURE_LABELS[a.measureKey] ?? a.measureKey,
    value: a.value,
    responseCount: a.responseCount,
    suppressed: isSuppressed(a.responseCount),
  };
}

function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return Math.round((values.reduce((s, v) => s + v, 0) / values.length) * 10) / 10;
}

function buildBreakdown(
  rows: SurveyAggregate[],
  dimension: BreakdownDimension,
  label: string,
): BreakdownView {
  const forDim = rows.filter((r) => r.breakdownDimension === dimension);
  // Preserve first-seen order of group values.
  const order: string[] = [];
  for (const r of forDim) {
    if (r.breakdownValue && !order.includes(r.breakdownValue)) order.push(r.breakdownValue);
  }

  const groups: BreakdownGroup[] = order.map((value) => {
    const groupRows = forDim.filter((r) => r.breakdownValue === value);
    const n = groupRows[0]?.responseCount ?? 0;
    const suppressed = isSuppressed(n);
    return {
      dimension,
      value,
      responseCount: n,
      suppressed,
      index: suppressed ? null : mean(groupRows.map((r) => r.value)),
      domains: groupRows.map(toDomainScore),
    };
  });

  return { dimension, label, groups };
}

export async function getStudentWellbeing(): Promise<WellbeingSnapshot> {
  const rows = sampleAggregates;
  const schoolwide = rows.filter((r) => r.breakdownDimension === null);

  const flourishing = schoolwide
    .filter((r) => r.measureType === "flourishing_domain")
    .map(toDomainScore);
  const community = schoolwide
    .filter((r) => r.measureType === "community_wellbeing")
    .map(toDomainScore);
  const strengths = schoolwide
    .filter((r) => r.measureType === "via_strength")
    .map(toDomainScore);

  const lowestDomain =
    flourishing.length > 0
      ? flourishing.reduce((lo, d) => (d.value < lo.value ? d : lo), flourishing[0])
      : null;

  return {
    isDemo: true,
    school: sampleSchoolName,
    period: samplePeriod,
    threshold: SUPPRESSION_THRESHOLD,
    respondents: flourishing[0]?.responseCount ?? 0,
    flourishing,
    community,
    strengths,
    flourishingIndex: mean(flourishing.map((d) => d.value)),
    communityIndex: mean(community.map((d) => d.value)),
    lowestDomain,
    breakdowns: [
      buildBreakdown(rows, "grade", "By grade"),
      buildBreakdown(rows, "cohort", "By cohort"),
    ].filter((b) => b.groups.length > 0),
  };
}

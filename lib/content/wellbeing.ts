/**
 * Student Wellbeing — placeholder survey-scores data.
 *
 * This is the reusable survey-scores SHAPE that future screens (analytics,
 * goals, annual cycle) will consume. Modeled on the reference project's
 * `survey_aggregates` table: every score carries a respondent count
 * (`responseCount`) so small-cell suppression can hide figures based on too
 * few responses — critical because this is minors' wellbeing data.
 *
 * Sample data only: generic labels ("Sample School", "Grade 6", "Cohort A"),
 * never a real school or student. Deterministic (no randomness) so the mockup
 * renders identically every time.
 */

export type MeasureType =
  | "flourishing_domain"
  | "community_wellbeing"
  | "via_strength";

/** null dimension/value on an aggregate = school-wide. */
export type BreakdownDimension = "grade" | "cohort";

/** One aggregate score for one measure, for one group. The atomic record. */
export interface SurveyAggregate {
  measureType: MeasureType;
  measureKey: string; // e.g. "happiness_life_satisfaction"
  value: number; // mean score, 0–10 scale
  responseCount: number; // n respondents contributing — drives suppression
  breakdownDimension: BreakdownDimension | null; // null = school-wide
  breakdownValue: string | null; // null = school-wide, else "Grade 6" / "Cohort A"
}

export interface SurveyPeriod {
  id: string;
  name: string; // "2025–26 Annual"
  status: "draft" | "active" | "archived";
  isCurrent: boolean;
  periodStart: string; // ISO date
  periodEnd: string;
}

export interface MeasureRef {
  key: string;
  label: string;
  short?: string; // compact axis label for the radar
}

// ── Reference vocabulary (subset of the Harvard Flourishing measures) ────────
export const FLOURISHING_DOMAINS: MeasureRef[] = [
  { key: "happiness_life_satisfaction", label: "Happiness & life satisfaction", short: "Happiness" },
  { key: "mental_physical_health", label: "Mental & physical health", short: "Health" },
  { key: "meaning_purpose", label: "Meaning & purpose", short: "Meaning" },
  { key: "character_virtue", label: "Character & virtue", short: "Character" },
  { key: "close_social_relationships", label: "Close social relationships", short: "Relationships" },
  { key: "financial_material_stability", label: "Safety & material stability", short: "Stability" },
];

export const COMMUNITY_DOMAINS: MeasureRef[] = [
  { key: "relationships_trust", label: "Relationships & trust" },
  { key: "leadership_school_vision", label: "Leadership & school vision" },
  { key: "supportive_structures_practices", label: "Supportive structures & practices" },
  { key: "belonging_satisfaction", label: "Belonging & satisfaction" },
  { key: "shared_purpose_contribution", label: "Shared purpose & contribution" },
];

/** VIA character strengths present in THIS sample report (a subset of the 24). */
export const VIA_STRENGTHS: MeasureRef[] = [
  { key: "curiosity", label: "Curiosity" },
  { key: "love_of_learning", label: "Love of learning" },
  { key: "perseverance", label: "Perseverance" },
  { key: "kindness", label: "Kindness" },
  { key: "teamwork", label: "Teamwork" },
  { key: "fairness", label: "Fairness" },
  { key: "gratitude", label: "Gratitude" },
  { key: "hope", label: "Hope" },
  { key: "humor", label: "Humour" },
  { key: "zest", label: "Zest" },
];

/** key -> human label, across all measure types (keys are unique). */
export const MEASURE_LABELS: Record<string, string> = Object.fromEntries(
  [...FLOURISHING_DOMAINS, ...COMMUNITY_DOMAINS, ...VIA_STRENGTHS].map((m) => [m.key, m.label]),
);

/** key -> compact label (falls back to the full label when no short set). */
export const MEASURE_SHORT: Record<string, string> = Object.fromEntries(
  [...FLOURISHING_DOMAINS, ...COMMUNITY_DOMAINS, ...VIA_STRENGTHS].map((m) => [m.key, m.short ?? m.label]),
);

// ── Deterministic sample scores (0–10) ───────────────────────────────────────
const FLOURISHING_SCORES: Record<string, number> = {
  happiness_life_satisfaction: 7.4,
  mental_physical_health: 6.2, // deliberately the lowest — a highlighted concern
  meaning_purpose: 7.1,
  character_virtue: 7.8,
  close_social_relationships: 8.0,
  financial_material_stability: 6.9,
};
const COMMUNITY_SCORES: Record<string, number> = {
  relationships_trust: 7.5,
  leadership_school_vision: 6.8,
  supportive_structures_practices: 7.0,
  belonging_satisfaction: 7.6,
  shared_purpose_contribution: 7.2,
};
const VIA_SCORES: Record<string, number> = {
  curiosity: 7.9,
  love_of_learning: 7.2,
  perseverance: 6.7,
  kindness: 8.1,
  teamwork: 7.4,
  fairness: 7.6,
  gratitude: 7.0,
  hope: 6.9,
  humor: 7.7,
  zest: 6.4,
};

const SCHOOLWIDE_N = 412;

function clamp10(v: number): number {
  return Math.round(Math.max(0, Math.min(10, v)) * 10) / 10;
}

function agg(
  measureType: MeasureType,
  measureKey: string,
  value: number,
  responseCount: number,
  breakdownDimension: BreakdownDimension | null,
  breakdownValue: string | null,
): SurveyAggregate {
  return { measureType, measureKey, value, responseCount, breakdownDimension, breakdownValue };
}

function schoolwideRows(): SurveyAggregate[] {
  return [
    ...FLOURISHING_DOMAINS.map((d) =>
      agg("flourishing_domain", d.key, FLOURISHING_SCORES[d.key], SCHOOLWIDE_N, null, null),
    ),
    ...COMMUNITY_DOMAINS.map((d) =>
      agg("community_wellbeing", d.key, COMMUNITY_SCORES[d.key], SCHOOLWIDE_N, null, null),
    ),
    ...VIA_STRENGTHS.map((d) =>
      agg("via_strength", d.key, VIA_SCORES[d.key], SCHOOLWIDE_N, null, null),
    ),
  ];
}

/** Break the headline flourishing domains down for one group (shifted by delta). */
function groupRows(
  dimension: BreakdownDimension,
  value: string,
  n: number,
  delta: number,
): SurveyAggregate[] {
  return FLOURISHING_DOMAINS.map((d) =>
    agg("flourishing_domain", d.key, clamp10(FLOURISHING_SCORES[d.key] + delta), n, dimension, value),
  );
}

// A realistic spread of groups: most with healthy n, and DELIBERATELY a couple
// with low n (Grade 10 = 7, Cohort C = 3) so suppression is visibly exercised.
const GRADE_GROUPS: SurveyAggregate[] = [
  groupRows("grade", "Grade 6", 124, 0.3),
  groupRows("grade", "Grade 7", 112, 0.1),
  groupRows("grade", "Grade 8", 98, -0.2),
  groupRows("grade", "Grade 9", 86, -0.4),
  groupRows("grade", "Grade 10", 7, -0.1), // low n -> suppressed
].flat();

const COHORT_GROUPS: SurveyAggregate[] = [
  groupRows("cohort", "Cohort A", 140, 0.2),
  groupRows("cohort", "Cohort B", 95, -0.1),
  groupRows("cohort", "Cohort C", 3, 0.0), // low n -> suppressed
].flat();

export const sampleAggregates: SurveyAggregate[] = [
  ...schoolwideRows(),
  ...GRADE_GROUPS,
  ...COHORT_GROUPS,
];

export const samplePeriod: SurveyPeriod = {
  id: "sp-2025-26",
  name: "2025–26 Annual",
  status: "active",
  isCurrent: true,
  periodStart: "2025-09-01",
  periodEnd: "2025-09-30",
};

export const sampleSchoolName = "Sample School";

/**
 * Workspace overview + annual-cycle loaders.
 *
 * Frontend-only. Every number is DERIVED from the existing placeholder data
 * (wellbeing survey scores, goals, interventions, sample adoptions) so the
 * workspace agrees with the Student Wellbeing dashboard and the Interventions
 * library rather than inventing a parallel set.
 */
import { getStudentWellbeing, type DomainScore } from "./wellbeing";
import { getGoals } from "./goals";
import { getInterventions } from "./interventions";
import { sampleEducators, sampleAdoptions } from "@/lib/content/program-activity";
import { FLOURISHING_DOMAINS, COMMUNITY_DOMAINS } from "@/lib/content/wellbeing";

/** Year-over-year shift used to derive the prior period from the current one. */
const YEAR_SHIFT = 0.4;
/** Sample "last upload" date. Fixed in the past so the stale prompt is reliably
 *  demonstrable (and only gets more stale as real time moves forward). */
const LATEST_UPLOAD = "2025-06-05";

function clamp10(v: number): number {
  return Math.round(Math.max(0, Math.min(10, v)) * 10) / 10;
}

function monthsSince(iso: string): number {
  const then = new Date(iso).getTime();
  const now = new Date().getTime();
  return Math.floor((now - then) / (1000 * 60 * 60 * 24 * 30.44));
}

export interface OverviewChecklistItem {
  label: string;
  done: boolean;
  href: string;
}

export interface MostAdopted {
  title: string;
  count: number;
}

export interface WorkspaceOverview {
  school: string;
  periodName: string;
  flourishingIndex: number;
  communityIndex: number;
  respondents: number;
  yoyDelta: number;
  flourishing: DomainScore[];
  educatorsActive: number;
  educatorsTotal: number;
  goalsFinalized: number;
  goalsInReview: number;
  interventionsAdopted: number;
  goalsCovered: number;
  goalsOnTrack: number;
  adoptionRatePct: number;
  checkIns30d: number;
  educatorsNoAdoption: number;
  mostAdopted: MostAdopted[];
  checklist: OverviewChecklistItem[];
  completeness: number;
}

export async function getWorkspaceOverview(): Promise<WorkspaceOverview> {
  const [wellbeing, goals, interventions] = await Promise.all([
    getStudentWellbeing(),
    getGoals(),
    getInterventions(),
  ]);

  const scoreByKey = new Map(wellbeing.flourishing.map((d) => [d.key, d.value]));
  const finalizedGoals = goals.filter((g) => g.status === "finalized");
  const goalsInReview = goals.filter((g) => g.status === "draft").length;

  // A finalized goal is "on track" when the current score is within 90% of target.
  const goalsOnTrack = finalizedGoals.filter((g) => {
    const current = scoreByKey.get(g.measureKey);
    return current !== undefined && current >= g.targetValue * 0.9;
  }).length;

  const educatorsActive = sampleEducators.filter((e) => e.active).length;
  const adopterIds = new Set(sampleAdoptions.map((a) => a.educatorId));
  const goalsCovered = new Set(sampleAdoptions.map((a) => a.goalId)).size;
  const checkIns30d = sampleAdoptions.reduce((s, a) => s + a.checkIns, 0);

  const titleById = new Map(interventions.map((i) => [i.id, i.title]));
  const counts = new Map<string, number>();
  for (const a of sampleAdoptions) counts.set(a.interventionId, (counts.get(a.interventionId) ?? 0) + 1);
  const mostAdopted: MostAdopted[] = [...counts.entries()]
    .map(([id, count]) => ({ title: titleById.get(id) ?? id, count }))
    .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title))
    .slice(0, 5);

  const priorIndex = clamp10(wellbeing.flourishingIndex - YEAR_SHIFT);
  const yoyDelta = Math.round((wellbeing.flourishingIndex - priorIndex) * 10) / 10;

  const hasContextDocs = true; // sample: school context provided
  const checklist: OverviewChecklistItem[] = [
    { label: "Survey results uploaded", done: wellbeing.flourishing.length > 0, href: "/dashboard/admin/workspace/upload" },
    { label: "School context added", done: hasContextDocs, href: "/dashboard/admin/documents" },
    { label: "Goals reviewed & finalized", done: goalsInReview === 0 && finalizedGoals.length > 0, href: "/dashboard/admin/goals" },
    { label: "Educators adopting interventions", done: adopterIds.size > 0, href: "/dashboard/admin/interventions" },
    { label: "Value evidence captured", done: false, href: "/dashboard/admin/workspace/annual-cycle" },
  ];
  const completeness = Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100);

  return {
    school: wellbeing.school,
    periodName: wellbeing.period.name,
    flourishingIndex: wellbeing.flourishingIndex,
    communityIndex: wellbeing.communityIndex,
    respondents: wellbeing.respondents,
    yoyDelta,
    flourishing: wellbeing.flourishing,
    educatorsActive,
    educatorsTotal: sampleEducators.length,
    goalsFinalized: finalizedGoals.length,
    goalsInReview,
    interventionsAdopted: sampleAdoptions.length,
    goalsCovered,
    goalsOnTrack,
    adoptionRatePct: educatorsActive > 0 ? Math.round((adopterIds.size / educatorsActive) * 100) : 0,
    checkIns30d,
    educatorsNoAdoption: Math.max(0, educatorsActive - adopterIds.size),
    mostAdopted,
    checklist,
    completeness,
  };
}

// ── Annual cycle ─────────────────────────────────────────────────────────────
export interface TrendPoint {
  periodName: string;
  flourishing: Record<string, number>;
  communityWellbeing: Record<string, number>;
}

export interface AnnualPeriod {
  id: string;
  name: string;
  status: "archived" | "active";
  isCurrent: boolean;
  records: number;
  uploadedAt: string;
}

export interface AnnualCycle {
  periods: AnnualPeriod[];
  trend: TrendPoint[];
  stale: boolean;
  monthsSinceLatest: number;
}

export async function getAnnualCycle(): Promise<AnnualCycle> {
  const wellbeing = await getStudentWellbeing();

  const currentFlourishing: Record<string, number> = {};
  const currentCommunity: Record<string, number> = {};
  for (const d of wellbeing.flourishing) currentFlourishing[d.key] = d.value;
  for (const d of wellbeing.community) currentCommunity[d.key] = d.value;

  const prior = (rec: Record<string, number>): Record<string, number> =>
    Object.fromEntries(Object.entries(rec).map(([k, v]) => [k, clamp10(v - YEAR_SHIFT)]));

  const priorName = "2024–25 Annual";
  const trend: TrendPoint[] = [
    { periodName: priorName, flourishing: prior(currentFlourishing), communityWellbeing: prior(currentCommunity) },
    { periodName: wellbeing.period.name, flourishing: currentFlourishing, communityWellbeing: currentCommunity },
  ];

  const monthsSinceLatest = monthsSince(LATEST_UPLOAD);
  const periods: AnnualPeriod[] = [
    { id: "p-2024", name: priorName, status: "archived", isCurrent: false, records: 168, uploadedAt: "2024-06-10" },
    { id: "p-2025", name: wellbeing.period.name, status: "active", isCurrent: true, records: 176, uploadedAt: LATEST_UPLOAD },
  ];

  return { periods, trend, stale: monthsSinceLatest >= 12, monthsSinceLatest };
}

/** Measure options for the YoY trend selector (index + flourishing + community). */
export const TREND_MEASURES: { value: string; label: string }[] = [
  { value: "__index__", label: "Flourishing index" },
  ...FLOURISHING_DOMAINS.map((d) => ({ value: `f:${d.key}`, label: d.label })),
  ...COMMUNITY_DOMAINS.map((d) => ({ value: `c:${d.key}`, label: d.label })),
];

export function trendValueFor(point: TrendPoint, measure: string): number | null {
  if (measure === "__index__") {
    const vals = Object.values(point.flourishing);
    return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
  }
  const [grp, key] = measure.split(":");
  if (grp === "f") return point.flourishing[key] ?? null;
  if (grp === "c") return point.communityWellbeing[key] ?? null;
  return null;
}

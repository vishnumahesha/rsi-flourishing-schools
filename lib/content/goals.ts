/**
 * Improvement goals — placeholder data.
 *
 * Modeled on the reference project's `goals` table. Each goal targets one of
 * the SAME flourishing domains shown on the Student Wellbeing dashboard
 * (shared measure keys from lib/content/wellbeing.ts), so the survey results,
 * goals, and interventions all connect coherently.
 *
 * `aiCitations` are data-provenance references (which survey / context drove the
 * recommendation) — clearly sample, not research citations. No real names.
 */
export type GoalStatus = "draft" | "finalized" | "archived";

export interface Goal {
  id: string;
  title: string;
  description: string;
  measureKey: string; // flourishing domain key (shared with wellbeing)
  targetValue: number; // 0–10
  targetDate: string; // ISO date
  status: GoalStatus;
  aiRecommended: boolean;
  aiConfidence: number; // 0–1
  aiRationale: string;
  aiCitations: string[]; // sample provenance, e.g. "2025–26 flourishing survey"
}

export const sampleGoals: Goal[] = [
  {
    id: "goal-mental-health",
    title: "Lift student mental & physical health",
    description:
      "Introduce low-lift daily practices that support student mental and physical health across all year groups.",
    measureKey: "mental_physical_health",
    targetValue: 7.0,
    targetDate: "2026-06-30",
    status: "draft",
    aiRecommended: true,
    aiConfidence: 0.86,
    aiRationale:
      "Mental & physical health scored 6.2/10 — the lowest flourishing domain this cycle. Movement and outdoor practices are strong, low-cost levers for this domain.",
    aiCitations: ["2025–26 flourishing survey", "School wellbeing priorities"],
  },
  {
    id: "goal-meaning",
    title: "Grow students' sense of meaning & purpose",
    description:
      "Connect classroom work to real community needs so more students report a clear sense of purpose.",
    measureKey: "meaning_purpose",
    targetValue: 7.8,
    targetDate: "2026-06-30",
    status: "draft",
    aiRecommended: true,
    aiConfidence: 0.64,
    aiRationale:
      "Meaning & purpose sits mid-range (7.1/10) with room to grow. Service-learning is the best-evidenced lever available in your library.",
    aiCitations: ["2025–26 flourishing survey", "School mission statement"],
  },
  {
    id: "goal-stability",
    title: "Strengthen students' sense of safety & stability",
    description:
      "Build predictable routines and supportive structures so students feel safe and settled at school.",
    measureKey: "financial_material_stability",
    targetValue: 7.5,
    targetDate: "2026-09-30",
    status: "draft",
    aiRecommended: true,
    aiConfidence: 0.43,
    aiRationale:
      "Safety & material stability scored 6.9/10. Confidence is lower here — fewer library practices map directly to this domain, so treat this as exploratory.",
    aiCitations: ["2025–26 flourishing survey"],
  },
  {
    id: "goal-belonging",
    title: "Deepen belonging through cross-grade connection",
    description:
      "Use small mixed-grade groups so every student has a consistent place to belong.",
    measureKey: "close_social_relationships",
    targetValue: 8.5,
    targetDate: "2026-06-30",
    status: "draft",
    aiRecommended: true,
    aiConfidence: 0.79,
    aiRationale:
      "Close social relationships is a relative strength (8.0/10); a modest push could make it a signature. Tutor circles map directly to this domain.",
    aiCitations: ["2025–26 flourishing survey", "Community wellbeing: belonging"],
  },
  {
    id: "goal-character",
    title: "Make character & virtue visible",
    description:
      "Name and celebrate character strengths explicitly across the school month by month.",
    measureKey: "character_virtue",
    targetValue: 8.2,
    targetDate: "2026-06-30",
    status: "finalized",
    aiRecommended: true,
    aiConfidence: 0.78,
    aiRationale:
      "Character & virtue scored 7.8/10. A monthly strengths focus is a light, well-evidenced way to build on it.",
    aiCitations: ["2025–26 flourishing survey"],
  },
  {
    id: "goal-happiness",
    title: "Sustain everyday happiness & life satisfaction",
    description:
      "Protect the daily practices that keep happiness and life satisfaction high.",
    measureKey: "happiness_life_satisfaction",
    targetValue: 7.8,
    targetDate: "2026-06-30",
    status: "finalized",
    aiRecommended: false,
    aiConfidence: 0,
    aiRationale: "",
    aiCitations: [],
  },
];

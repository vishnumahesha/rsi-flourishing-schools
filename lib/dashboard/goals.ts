/**
 * Goals loader + AI-confidence tiering. Frontend-only: returns sample data.
 */
import { sampleGoals, type Goal } from "@/lib/content/goals";
import { MEASURE_LABELS } from "@/lib/content/wellbeing";

export type { Goal, GoalStatus } from "@/lib/content/goals";

export interface ConfidenceTier {
  label: string; // "High" | "Medium" | "Low"
  variant: "success" | "warning" | "muted"; // maps to Badge variants
}

/** Bucket an AI confidence score (0–1) into a display tier (v2 thresholds). */
export function confidenceTier(c: number): ConfidenceTier {
  if (c >= 0.75) return { label: "High confidence", variant: "success" };
  if (c >= 0.5) return { label: "Medium confidence", variant: "warning" };
  return { label: "Low confidence", variant: "muted" };
}

export function goalMeasureLabel(measureKey: string): string {
  return MEASURE_LABELS[measureKey] ?? measureKey;
}

export async function getGoals(): Promise<Goal[]> {
  return sampleGoals;
}

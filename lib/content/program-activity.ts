/**
 * Program activity — placeholder adoptions + educators.
 *
 * Ties the existing intervention library and finalized goals together so the
 * workspace overview's adoption scoreboard reflects real relationships in the
 * sample data (not a parallel invented set). `interventionId` values reference
 * lib/content/interventions.ts; `goalId` values reference the FINALIZED goals in
 * lib/content/goals.ts. Generic sample names only.
 */
export interface Educator {
  id: string;
  name: string;
  active: boolean;
}

export interface Adoption {
  id: string;
  interventionId: string;
  goalId: string; // a finalized goal
  educatorId: string;
  status: "planned" | "active" | "completed" | "paused";
  checkIns: number; // check-ins logged in the last 30 days
}

export const sampleEducators: Educator[] = [
  { id: "ed-a", name: "Sample Teacher A", active: true },
  { id: "ed-b", name: "Sample Teacher B", active: true },
  { id: "ed-c", name: "Sample Teacher C", active: true },
  { id: "ed-d", name: "Sample Teacher D", active: true },
  { id: "ed-e", name: "Sample Teacher E", active: true },
  { id: "ed-f", name: "Sample Teacher F", active: true },
  { id: "ed-g", name: "Sample Teacher G", active: true },
  { id: "ed-h", name: "Sample Teacher H", active: true },
];

export const sampleAdoptions: Adoption[] = [
  { id: "ad-1", interventionId: "iv-gratitude", goalId: "goal-happiness", educatorId: "ed-a", status: "active", checkIns: 3 },
  { id: "ad-2", interventionId: "iv-outdoor", goalId: "goal-happiness", educatorId: "ed-a", status: "active", checkIns: 1 },
  { id: "ad-3", interventionId: "iv-strengths", goalId: "goal-character", educatorId: "ed-b", status: "active", checkIns: 2 },
  { id: "ad-4", interventionId: "iv-kindness", goalId: "goal-character", educatorId: "ed-c", status: "active", checkIns: 1 },
  { id: "ad-5", interventionId: "iv-movement", goalId: "goal-happiness", educatorId: "ed-d", status: "active", checkIns: 2 },
  { id: "ad-6", interventionId: "iv-gratitude", goalId: "goal-happiness", educatorId: "ed-e", status: "active", checkIns: 1 },
  { id: "ad-7", interventionId: "iv-strengths", goalId: "goal-character", educatorId: "ed-f", status: "planned", checkIns: 0 },
  { id: "ad-8", interventionId: "iv-tutor-circles", goalId: "goal-character", educatorId: "ed-g", status: "planned", checkIns: 0 },
];

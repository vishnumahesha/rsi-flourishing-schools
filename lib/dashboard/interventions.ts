/**
 * Interventions loader + smart-match. Frontend-only: returns sample data.
 */
import { sampleInterventions, type Intervention, type Provenance } from "@/lib/content/interventions";

export type { Intervention, Provenance, InterventionCategory } from "@/lib/content/interventions";

export const PROVENANCE_LABELS: Record<Provenance, string> = {
  rsi_curated: "RSI curated",
  educator_created: "Educator created",
};

export async function getInterventions(): Promise<Intervention[]> {
  return sampleInterventions;
}

/** Single searchable text blob for an intervention. Used by BOTH the library
 *  filter and the match scorer so they never disagree on what "matches". */
export function interventionHaystack(it: Intervention): string {
  return `${it.title} ${it.description} ${it.category} ${it.flourishingDomains.join(" ")} ${it.gradeLevels}`.toLowerCase();
}

/**
 * Heuristic relevance score against search tokens, with a boost when the
 * intervention targets the school's lowest flourishing domain. Ported from the
 * reference project's scoreInterventionMatch.
 */
export function scoreInterventionMatch(
  it: Intervention,
  tokens: readonly string[],
  lowestDomainKey: string | null,
): number {
  const hay = interventionHaystack(it);
  let score = tokens.reduce((acc, t) => acc + (hay.includes(t.toLowerCase()) ? 1 : 0), 0);
  if (lowestDomainKey && it.flourishingDomains.includes(lowestDomainKey)) score += 2;
  return score;
}

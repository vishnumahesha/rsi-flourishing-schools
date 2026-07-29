/**
 * Platform console loaders. Frontend-only: returns sample data.
 *
 * Network analytics reuses the wellbeing survey-scores shape and the SAME
 * small-cell suppression threshold, applied at the network level: a domain's
 * cross-school mean is hidden when it is based on fewer than the threshold of
 * responses (protecting a small/single contributor).
 */
import {
  sampleOrgs,
  sampleContracts,
  sampleRenewalAlerts,
  sampleAuditEvents,
  sampleKbDocs,
  type ConsoleOrg,
  type Contract,
  type RenewalAlert,
  type AuditEvent,
  type KbDoc,
} from "@/lib/content/console";
import { FLOURISHING_DOMAINS } from "@/lib/content/wellbeing";
import { SUPPRESSION_THRESHOLD, isSuppressed } from "@/lib/dashboard/wellbeing";

const STALE_DAYS = 365;

export async function getConsoleOrgs(): Promise<ConsoleOrg[]> {
  return sampleOrgs;
}

export async function getConsoleOrg(id: string): Promise<ConsoleOrg | null> {
  return sampleOrgs.find((o) => o.id === id) ?? null;
}

// ── Network analytics (with suppression) ─────────────────────────────────────
export interface NetworkDomain {
  key: string;
  label: string;
  mean: number | null; // null when suppressed
  suppressed: boolean;
  orgs: number;
  respondents: number;
}

export interface NetworkAnalytics {
  threshold: number;
  activeOrgs: number;
  totalAggregateRows: number;
  measuresWithData: number;
  domains: NetworkDomain[];
}

export async function getNetworkAnalytics(): Promise<NetworkAnalytics> {
  const uploaded = sampleOrgs.filter((o) => o.aggregateCount > 0 && o.status === "active");

  const domains: NetworkDomain[] = FLOURISHING_DOMAINS.map((d) => {
    let sumWeighted = 0;
    let respondents = 0;
    let orgs = 0;
    for (const o of uploaded) {
      const cell = o.flourishing[d.key];
      if (cell) {
        sumWeighted += cell.value * cell.n;
        respondents += cell.n;
        orgs += 1;
      }
    }
    const suppressed = respondents > 0 && isSuppressed(respondents);
    const mean = respondents > 0 && !suppressed ? Math.round((sumWeighted / respondents) * 10) / 10 : null;
    return { key: d.key, label: d.label, mean, suppressed, orgs, respondents };
  });

  return {
    threshold: SUPPRESSION_THRESHOLD,
    activeOrgs: sampleOrgs.filter((o) => o.status === "active").length,
    // Sum over the SAME set that feeds the means (active + uploaded), so the
    // stat doesn't include a suspended org's rows that contribute nothing.
    totalAggregateRows: uploaded.reduce((s, o) => s + o.aggregateCount, 0),
    measuresWithData: domains.filter((d) => d.respondents > 0).length,
    domains,
  };
}

// ── Ingestion status ─────────────────────────────────────────────────────────
export type IngestionState = "received" | "pending" | "stale";

export interface IngestionRow {
  id: string;
  name: string;
  latestPeriodName: string | null;
  ageDays: number | null;
  uploadCount: number;
  aggregateCount: number;
  state: IngestionState;
}

export interface IngestionStatus {
  rows: IngestionRow[];
  received: number;
  pending: number;
  stale: number;
}

function ageDaysOf(iso: string | null): number | null {
  if (!iso) return null;
  return Math.floor((new Date().getTime() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24));
}

export async function getIngestionStatus(): Promise<IngestionStatus> {
  // Only active orgs are ingestion action items; suspended/archived are excluded.
  const rows: IngestionRow[] = sampleOrgs.filter((o) => o.status === "active").map((o) => {
    const ageDays = ageDaysOf(o.latestPeriodDate);
    const state: IngestionState =
      o.aggregateCount === 0 ? "pending" : ageDays !== null && ageDays > STALE_DAYS ? "stale" : "received";
    return {
      id: o.id,
      name: o.name,
      latestPeriodName: o.latestPeriodName,
      ageDays,
      uploadCount: o.uploadCount,
      aggregateCount: o.aggregateCount,
      state,
    };
  });
  return {
    rows,
    received: rows.filter((r) => r.state === "received").length,
    pending: rows.filter((r) => r.state === "pending").length,
    stale: rows.filter((r) => r.state === "stale").length,
  };
}

// ── Contracts / audit / KB (read-only sample) ────────────────────────────────
export interface ContractRow extends Contract {
  expired: boolean;
}

export interface ContractsView {
  contracts: ContractRow[];
  upcoming: RenewalAlert[];
  sent: RenewalAlert[];
}

export async function getContracts(): Promise<ContractsView> {
  const now = new Date().getTime();
  const contracts: ContractRow[] = sampleContracts.map((c) => ({
    ...c,
    expired: new Date(c.endDate).getTime() < now,
  }));
  // An alert is "upcoming" only if it hasn't fired AND its due date is still
  // ahead; a past-due (or fired) alert has effectively been sent.
  const upcoming = sampleRenewalAlerts.filter((a) => !a.fired && new Date(a.dueAt).getTime() >= now);
  const sent = sampleRenewalAlerts.filter((a) => a.fired || new Date(a.dueAt).getTime() < now);
  return { contracts, upcoming, sent };
}

export async function getAuditLog(): Promise<AuditEvent[]> {
  return sampleAuditEvents;
}

export async function getKnowledgeBase(): Promise<KbDoc[]> {
  return sampleKbDocs;
}

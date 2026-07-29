/**
 * Platform console — placeholder data (platform_admin persona).
 *
 * A network-level view above individual schools. All SAMPLE data: generic org
 * names, no real schools, no real contracts, no real people. Network analytics
 * reuses the survey-scores SHAPE from lib/content/wellbeing.ts (domain keys +
 * value + response count) so small-cell suppression applies the same way.
 */
export type OrgStatus = "active" | "suspended" | "archived";
export type ContractTerm = "one_year" | "multi_year" | "pilot";
export type AlertMilestone = "twelve_month" | "eight_month";
export type KbSourceType = "document" | "url" | "video" | "rsi_internal";

export interface ConsoleUser {
  name: string;
  email: string;
  role: "school_admin" | "educator";
  active: boolean;
}
export interface PendingInvite {
  email: string;
  role: "school_admin" | "educator";
  invitedAt: string;
}
export interface ImportRun {
  filename: string;
  created: number;
  skipped: number;
  errored: number;
  at: string;
}

/** Per-org school-wide flourishing contribution (only domains the org reported). */
export type OrgFlourishing = Record<string, { value: number; n: number }>;

export interface ConsoleOrg {
  id: string;
  name: string;
  slug: string;
  primaryContact: string;
  contactEmail: string;
  status: OrgStatus;
  createdAt: string;
  latestPeriodName: string | null;
  latestPeriodDate: string | null; // ISO
  uploadCount: number;
  aggregateCount: number;
  flourishing: OrgFlourishing;
  users: ConsoleUser[];
  pendingInvitations: PendingInvite[];
  importRuns: ImportRun[];
}

export interface Contract {
  id: string;
  orgName: string;
  term: ContractTerm;
  startDate: string;
  endDate: string;
}
export interface RenewalAlert {
  id: string;
  orgName: string;
  milestone: AlertMilestone;
  dueAt: string;
  fired: boolean;
}
export interface AuditEvent {
  id: string;
  at: string; // ISO datetime
  actorRole: string;
  action: string;
  entity: string;
  orgName: string | null;
}
export interface KbDoc {
  id: string;
  title: string;
  sourceType: KbSourceType;
  tags: string[];
  addedAt: string;
}

const admins = (n: number, slug: string): ConsoleUser[] =>
  Array.from({ length: n }, (_, i) => ({
    name: `Sample Admin ${String.fromCharCode(65 + i)}`,
    email: `admin${i + 1}@${slug}.example`,
    role: "school_admin" as const,
    active: true,
  }));
const educators = (n: number, slug: string): ConsoleUser[] =>
  Array.from({ length: n }, (_, i) => ({
    name: `Sample Teacher ${String.fromCharCode(65 + i)}`,
    email: `teacher${i + 1}@${slug}.example`,
    role: "educator" as const,
    active: true,
  }));

export const sampleOrgs: ConsoleOrg[] = [
  {
    id: "org-district-a",
    name: "Sample District A",
    slug: "sample-district-a",
    primaryContact: "Sample Contact A",
    contactEmail: "contact@sample-district-a.example",
    status: "active",
    createdAt: "2024-03-12",
    latestPeriodName: "2025–26 Annual",
    latestPeriodDate: "2025-10-02",
    uploadCount: 2,
    aggregateCount: 88,
    flourishing: {
      happiness_life_satisfaction: { value: 7.0, n: 290 },
      mental_physical_health: { value: 6.5, n: 290 },
      meaning_purpose: { value: 6.9, n: 290 },
      character_virtue: { value: 7.5, n: 290 },
      close_social_relationships: { value: 7.7, n: 290 },
    },
    users: [...admins(2, "sample-district-a"), ...educators(3, "sample-district-a")],
    pendingInvitations: [
      { email: "newlead@sample-district-a.example", role: "school_admin", invitedAt: "2025-11-04" },
    ],
    importRuns: [{ filename: "roster-autumn.csv", created: 34, skipped: 3, errored: 1, at: "2025-09-20" }],
  },
  {
    id: "org-riverside",
    name: "Riverside Sample Academy",
    slug: "riverside-sample-academy",
    primaryContact: "Sample Contact B",
    contactEmail: "contact@riverside-sample.example",
    status: "active",
    createdAt: "2024-06-01",
    latestPeriodName: "2025–26 Annual",
    latestPeriodDate: "2025-09-18",
    uploadCount: 1,
    aggregateCount: 71,
    flourishing: {
      happiness_life_satisfaction: { value: 7.6, n: 210 },
      mental_physical_health: { value: 6.0, n: 210 },
      meaning_purpose: { value: 7.3, n: 210 },
      character_virtue: { value: 8.0, n: 210 },
      close_social_relationships: { value: 7.9, n: 210 },
    },
    users: [...admins(1, "riverside-sample"), ...educators(4, "riverside-sample")],
    pendingInvitations: [],
    importRuns: [],
  },
  {
    id: "org-hillcrest",
    name: "Hillcrest Sample Schools",
    slug: "hillcrest-sample-schools",
    primaryContact: "Sample Contact C",
    contactEmail: "contact@hillcrest-sample.example",
    status: "active",
    createdAt: "2023-05-22",
    latestPeriodName: "2023–24 Annual",
    latestPeriodDate: "2024-05-30", // old -> stale
    uploadCount: 1,
    aggregateCount: 66,
    flourishing: {
      happiness_life_satisfaction: { value: 7.2, n: 340 },
      mental_physical_health: { value: 6.4, n: 340 },
      meaning_purpose: { value: 7.0, n: 340 },
      character_virtue: { value: 7.6, n: 340 },
      close_social_relationships: { value: 7.8, n: 340 },
    },
    users: [...admins(2, "hillcrest-sample"), ...educators(2, "hillcrest-sample")],
    pendingInvitations: [],
    importRuns: [{ filename: "staff-2023.csv", created: 41, skipped: 0, errored: 0, at: "2023-09-01" }],
  },
  {
    id: "org-pilot",
    name: "Sample Pilot Academy",
    slug: "sample-pilot-academy",
    primaryContact: "Sample Contact D",
    contactEmail: "contact@sample-pilot.example",
    status: "active",
    createdAt: "2026-01-15",
    latestPeriodName: "2025–26 Pilot",
    latestPeriodDate: "2026-02-10",
    uploadCount: 1,
    aggregateCount: 12,
    // Tiny pilot cohort (n=7). The ONLY org reporting "safety & material
    // stability" — so that measure's network mean is based on <10 responses.
    flourishing: {
      happiness_life_satisfaction: { value: 6.8, n: 7 },
      mental_physical_health: { value: 5.9, n: 7 },
      financial_material_stability: { value: 6.4, n: 7 },
    },
    users: [...admins(1, "sample-pilot")],
    pendingInvitations: [
      { email: "teacher1@sample-pilot.example", role: "educator", invitedAt: "2026-02-01" },
    ],
    importRuns: [],
  },
  {
    id: "org-meadowbrook",
    name: "Meadowbrook Sample District",
    slug: "meadowbrook-sample-district",
    primaryContact: "Sample Contact E",
    contactEmail: "contact@meadowbrook-sample.example",
    status: "active",
    createdAt: "2025-12-08",
    latestPeriodName: null,
    latestPeriodDate: null,
    uploadCount: 0,
    aggregateCount: 0, // no results yet -> pending
    flourishing: {},
    users: [...admins(1, "meadowbrook-sample")],
    pendingInvitations: [],
    importRuns: [],
  },
  {
    id: "org-charter",
    name: "Sample Charter Collective",
    slug: "sample-charter-collective",
    primaryContact: "Sample Contact F",
    contactEmail: "contact@sample-charter.example",
    status: "suspended",
    createdAt: "2024-01-30",
    latestPeriodName: "2024–25 Annual",
    latestPeriodDate: "2024-11-11",
    uploadCount: 1,
    aggregateCount: 60,
    flourishing: {},
    users: [...admins(1, "sample-charter")],
    pendingInvitations: [],
    importRuns: [],
  },
];

export const sampleContracts: Contract[] = [
  { id: "c-1", orgName: "Sample District A", term: "multi_year", startDate: "2024-08-01", endDate: "2027-07-31" },
  { id: "c-2", orgName: "Riverside Sample Academy", term: "one_year", startDate: "2025-09-01", endDate: "2026-08-31" },
  { id: "c-3", orgName: "Hillcrest Sample Schools", term: "one_year", startDate: "2024-06-01", endDate: "2025-05-31" },
  { id: "c-4", orgName: "Sample Pilot Academy", term: "pilot", startDate: "2026-01-15", endDate: "2026-07-14" },
];

export const sampleRenewalAlerts: RenewalAlert[] = [
  { id: "al-1", orgName: "Riverside Sample Academy", milestone: "eight_month", dueAt: "2026-01-01", fired: false },
  { id: "al-2", orgName: "Sample District A", milestone: "twelve_month", dueAt: "2026-07-31", fired: false },
  { id: "al-3", orgName: "Hillcrest Sample Schools", milestone: "twelve_month", dueAt: "2024-06-01", fired: true },
  { id: "al-4", orgName: "Hillcrest Sample Schools", milestone: "eight_month", dueAt: "2024-10-01", fired: true },
];

export const sampleAuditEvents: AuditEvent[] = [
  { id: "ev-1", at: "2026-02-10T09:14:00", actorRole: "platform_admin", action: "results.uploaded", entity: "survey_period", orgName: "Sample Pilot Academy" },
  { id: "ev-2", at: "2026-02-01T15:02:00", actorRole: "platform_admin", action: "invitation.sent", entity: "invitation", orgName: "Sample Pilot Academy" },
  { id: "ev-3", at: "2026-01-15T11:30:00", actorRole: "platform_admin", action: "org.created", entity: "organization", orgName: "Sample Pilot Academy" },
  { id: "ev-4", at: "2025-11-04T08:47:00", actorRole: "school_admin", action: "goal.finalized", entity: "goal", orgName: "Sample District A" },
  { id: "ev-5", at: "2025-10-02T13:20:00", actorRole: "school_admin", action: "results.uploaded", entity: "survey_period", orgName: "Sample District A" },
  { id: "ev-6", at: "2025-09-20T10:05:00", actorRole: "school_admin", action: "users.imported", entity: "import_run", orgName: "Sample District A" },
  { id: "ev-7", at: "2025-09-01T16:40:00", actorRole: "platform_admin", action: "contract.created", entity: "contract", orgName: "Riverside Sample Academy" },
  { id: "ev-8", at: "2025-08-12T12:00:00", actorRole: "platform_admin", action: "org.suspended", entity: "organization", orgName: "Sample Charter Collective" },
];

export const sampleKbDocs: KbDoc[] = [
  { id: "kb-1", title: "Flourishing survey interpretation guide", sourceType: "document", tags: ["survey", "domains"], addedAt: "2025-08-01" },
  { id: "kb-2", title: "Intervention selection playbook", sourceType: "document", tags: ["interventions", "goals"], addedAt: "2025-08-03" },
  { id: "kb-3", title: "Aggregate-only data handling policy", sourceType: "rsi_internal", tags: ["privacy", "policy"], addedAt: "2025-07-20" },
  { id: "kb-4", title: "Coaching conversation starters", sourceType: "url", tags: ["coach"], addedAt: "2025-09-10" },
  { id: "kb-5", title: "VIA character strengths overview", sourceType: "video", tags: ["character", "strengths"], addedAt: "2025-06-15" },
];

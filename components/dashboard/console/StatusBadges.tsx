import { Badge } from "@/components/ui/badge";
import type { OrgStatus } from "@/lib/content/console";
import type { IngestionState } from "@/lib/dashboard/console";

const ORG: Record<OrgStatus, "success" | "warning" | "muted"> = {
  active: "success",
  suspended: "warning",
  archived: "muted",
};

export function OrgStatusBadge({ status }: { status: OrgStatus }) {
  return <Badge variant={ORG[status]}>{status}</Badge>;
}

const ING: Record<IngestionState, "success" | "warning" | "muted"> = {
  received: "success",
  stale: "warning",
  pending: "muted",
};

export function IngestionBadge({ state }: { state: IngestionState }) {
  return <Badge variant={ING[state]}>{state}</Badge>;
}

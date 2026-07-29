import { PageHeading, DemoNotice, DashCard } from "@/components/dashboard/primitives";
import { AuditLogTable } from "@/components/dashboard/console/AuditLogTable";
import { getAuditLog } from "@/lib/dashboard/console";

export default async function AuditLogPage() {
  const events = await getAuditLog();

  return (
    <>
      <PageHeading
        title="Audit log"
        description="Append-only record of security-significant actions (sample events)."
      />
      <DemoNotice>Sample audit events. Filtering runs locally on this screen.</DemoNotice>
      <DashCard>
        <AuditLogTable events={events} />
      </DashCard>
    </>
  );
}

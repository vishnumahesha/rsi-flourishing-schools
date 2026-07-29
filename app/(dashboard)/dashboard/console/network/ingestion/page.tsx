import Link from "next/link";
import { PageHeading, DemoNotice, DashCard, StatCard } from "@/components/dashboard/primitives";
import { IngestionBadge } from "@/components/dashboard/console/StatusBadges";
import { getIngestionStatus } from "@/lib/dashboard/console";
import { CheckCircle2, Clock, AlertTriangle } from "lucide-react";

// Status is computed from the current date, so render per-request.
export const dynamic = "force-dynamic";

export default async function IngestionStatusPage() {
  const data = await getIngestionStatus();

  return (
    <>
      <PageHeading
        title="Network ingestion status"
        description="Which schools have uploaded results for the current cycle (sample data)."
      />
      <DemoNotice>Sample ingestion status across the demo organizations.</DemoNotice>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Received" value={data.received} icon={CheckCircle2} />
        <StatCard label="Pending" value={data.pending} icon={Clock} />
        <StatCard label="Stale (>12mo)" value={data.stale} icon={AlertTriangle} />
      </div>

      <DashCard title="All organizations" description="Click an org to drill in." className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th scope="col" className="py-2 pr-3">Organization</th>
                <th scope="col" className="py-2 px-3">Latest period</th>
                <th scope="col" className="py-2 px-3 text-right">Uploads</th>
                <th scope="col" className="py-2 px-3 text-right">Aggregates</th>
                <th scope="col" className="py-2 pl-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                    <Link
                      href={`/dashboard/console/organizations/${r.id}`}
                      className="rounded text-navy hover:text-crimson hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                    >
                      {r.name}
                    </Link>
                  </th>
                  <td className="py-2.5 px-3 text-slate">
                    {r.latestPeriodName ?? "—"}
                    {r.ageDays !== null && (
                      <span className="ml-2 text-xs text-slate">
                        {r.ageDays} day{r.ageDays === 1 ? "" : "s"} ago
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-slate">{r.uploadCount}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-slate">{r.aggregateCount}</td>
                  <td className="py-2.5 pl-3"><IngestionBadge state={r.state} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>
    </>
  );
}

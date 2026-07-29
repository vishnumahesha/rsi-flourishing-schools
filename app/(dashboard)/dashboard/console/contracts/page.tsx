import { PageHeading, DemoNotice, DashCard } from "@/components/dashboard/primitives";
import { Badge } from "@/components/ui/badge";
import { getContracts } from "@/lib/dashboard/console";
import { formatDate } from "@/lib/utils";
import type { ContractTerm, AlertMilestone } from "@/lib/content/console";

const TERM: Record<ContractTerm, string> = { one_year: "One year", multi_year: "Multi-year", pilot: "Pilot" };
const MILESTONE: Record<AlertMilestone, string> = { twelve_month: "12-month", eight_month: "8-month" };

// Active/expired and alert timing are computed from the current date.
export const dynamic = "force-dynamic";

export default async function ContractsPage() {
  const { contracts, upcoming, sent } = await getContracts();

  return (
    <>
      <PageHeading
        title="Contracts & renewals"
        description="Contract dates and renewal alerts at 12 and 8 months before end date (sample data)."
      />
      <DemoNotice>Sample contracts — not real agreements. Renewal alerts are illustrative only.</DemoNotice>

      <DashCard title={`Upcoming alerts (${upcoming.length})`}>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate">All quiet for now.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                  <th scope="col" className="py-2 pr-3">Organization</th>
                  <th scope="col" className="py-2 px-3">Milestone</th>
                  <th scope="col" className="py-2 pl-3 text-right">Due</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((a) => (
                  <tr key={a.id} className="border-t border-line">
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">{a.orgName}</th>
                    <td className="py-2.5 px-3"><Badge variant="warning">{MILESTONE[a.milestone]}</Badge></td>
                    <td className="py-2.5 pl-3 text-right text-slate">{formatDate(a.dueAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DashCard>

      <DashCard title={`Contracts (${contracts.length})`} className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th scope="col" className="py-2 pr-3">Organization</th>
                <th scope="col" className="py-2 px-3">Term</th>
                <th scope="col" className="py-2 px-3">Start</th>
                <th scope="col" className="py-2 px-3">End</th>
                <th scope="col" className="py-2 pl-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((c) => (
                <tr key={c.id} className="border-t border-line">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">{c.orgName}</th>
                  <td className="py-2.5 px-3"><Badge variant="outline">{TERM[c.term]}</Badge></td>
                  <td className="py-2.5 px-3 text-slate">{formatDate(c.startDate)}</td>
                  <td className="py-2.5 px-3 text-slate">{formatDate(c.endDate)}</td>
                  <td className="py-2.5 pl-3">
                    <Badge variant={c.expired ? "warning" : "success"}>{c.expired ? "Expired" : "Active"}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>

      {sent.length > 0 && (
        <DashCard title={`Recently sent (${sent.length})`} className="mt-6">
          <ul className="space-y-2 text-sm">
            {sent.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-navy">
                  {a.orgName} <span className="text-slate">— {MILESTONE[a.milestone]} alert</span>
                </span>
                <span className="text-xs text-slate">due {formatDate(a.dueAt)}</span>
              </li>
            ))}
          </ul>
        </DashCard>
      )}
    </>
  );
}

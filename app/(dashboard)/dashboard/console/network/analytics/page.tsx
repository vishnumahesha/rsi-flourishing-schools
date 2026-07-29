import { PageHeading, DemoNotice, DashCard, StatCard } from "@/components/dashboard/primitives";
import { Suppressed } from "@/components/dashboard/wellbeing/Suppressed";
import { getNetworkAnalytics } from "@/lib/dashboard/console";
import { Building2, Network, LayoutGrid } from "lucide-react";

export default async function NetworkAnalyticsPage() {
  const data = await getNetworkAnalytics();

  return (
    <>
      <PageHeading
        title="Network analytics"
        description="Aggregate, anonymized flourishing across partner schools. Each domain's mean is weighted by respondent count."
      />
      <DemoNotice>
        Sample rollup across the demo organizations. A domain based on fewer than {data.threshold} responses
        is hidden (—) to protect small contributors.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active organizations" value={data.activeOrgs} icon={Building2} />
        <StatCard label="Aggregate rows total" value={data.totalAggregateRows} icon={Network} />
        <StatCard label="Measures with data" value={data.measuresWithData} icon={LayoutGrid} />
      </div>

      <DashCard
        title="Flourishing — network mean"
        description="Cross-school mean per domain. Schools without a measure are excluded from its calculation."
        className="mt-6"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th scope="col" className="py-2 pr-3">Domain</th>
                <th scope="col" className="py-2 px-3 text-right">Network mean</th>
                <th scope="col" className="py-2 px-3 text-right">Orgs contributing</th>
                <th scope="col" className="py-2 pl-3 text-right">Total respondents</th>
              </tr>
            </thead>
            <tbody>
              {data.domains.map((d) => (
                <tr key={d.key} className="border-t border-line">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">{d.label}</th>
                  <td className="py-2.5 px-3 text-right tabular-nums text-navy">
                    {d.suppressed || d.mean === null ? (
                      <Suppressed />
                    ) : (
                      <span className="font-semibold">{d.mean.toFixed(1)}</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-slate">{d.orgs}</td>
                  <td className="py-2.5 pl-3 text-right tabular-nums text-slate">{d.respondents}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate">
          Aggregated, anonymized scores only — individual schools&rsquo; results are never exposed
          in a way that could identify a single school. Domains based on fewer than {data.threshold}{" "}
          responses are suppressed (—).
        </p>
      </DashCard>
    </>
  );
}

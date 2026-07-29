import Link from "next/link";
import { PageHeading, DemoNotice, DashCard, EmptyState } from "@/components/dashboard/primitives";
import { OrgStatusBadge } from "@/components/dashboard/console/StatusBadges";
import { getConsoleOrgs } from "@/lib/dashboard/console";
import { formatDate } from "@/lib/utils";
import { Building2 } from "lucide-react";

export default async function OrganizationsPage() {
  const orgs = await getConsoleOrgs();

  return (
    <>
      <PageHeading
        title="Organizations"
        description={`${orgs.length} partner school${orgs.length === 1 ? "" : "s"} on the platform (sample data).`}
      />
      <DemoNotice>Sample organizations — not real schools.</DemoNotice>

      {orgs.length === 0 ? (
        <EmptyState icon={Building2} title="No organizations yet" description="Onboarded partner schools will appear here." />
      ) : (
        <DashCard>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                  <th scope="col" className="py-2 pr-3">Name</th>
                  <th scope="col" className="py-2 px-3">Slug</th>
                  <th scope="col" className="py-2 px-3">Primary contact</th>
                  <th scope="col" className="py-2 px-3">Status</th>
                  <th scope="col" className="py-2 pl-3 text-right">Created</th>
                </tr>
              </thead>
              <tbody>
                {orgs.map((o) => (
                  <tr key={o.id} className="border-t border-line">
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium">
                      <Link
                        href={`/dashboard/console/organizations/${o.id}`}
                        className="rounded text-navy hover:text-crimson hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                      >
                        {o.name}
                      </Link>
                    </th>
                    <td className="py-2.5 px-3 text-slate">{o.slug}</td>
                    <td className="py-2.5 px-3 text-slate">{o.primaryContact}</td>
                    <td className="py-2.5 px-3"><OrgStatusBadge status={o.status} /></td>
                    <td className="py-2.5 pl-3 text-right text-slate">{formatDate(o.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashCard>
      )}
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, DashCard, StatCard, DemoNotice } from "@/components/dashboard/primitives";
import { Badge } from "@/components/ui/badge";
import { OrgStatusBadge } from "@/components/dashboard/console/StatusBadges";
import { getConsoleOrg } from "@/lib/dashboard/console";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export default async function OrgDetailPage({ params }: { params: Promise<{ orgId: string }> }) {
  const { orgId } = await params;
  const org = await getConsoleOrg(orgId);
  if (!org) notFound();

  const activeAdmins = org.users.filter((u) => u.role === "school_admin" && u.active).length;
  const activeEducators = org.users.filter((u) => u.role === "educator" && u.active).length;

  return (
    <>
      <Link
        href="/dashboard/console/organizations"
        className="mb-4 inline-flex items-center gap-1.5 rounded text-sm text-slate hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
      >
        <ArrowLeft className="h-4 w-4" /> Back to organizations
      </Link>
      <PageHeading
        title={org.name}
        description={`${org.slug} · ${org.primaryContact} (${org.contactEmail})`}
        action={<OrgStatusBadge status={org.status} />}
      />
      <DemoNotice>Sample organization — not a real school or its people.</DemoNotice>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Active administrators" value={activeAdmins} />
        <StatCard label="Active educators" value={activeEducators} />
        <StatCard label="Pending invitations" value={org.pendingInvitations.length} />
      </div>

      <DashCard title="Users" description="All members of this organization." className="mt-6">
        {org.users.length === 0 ? (
          <p className="text-sm text-slate">No users yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                  <th scope="col" className="py-2 pr-3">Name</th>
                  <th scope="col" className="py-2 px-3">Email</th>
                  <th scope="col" className="py-2 px-3">Role</th>
                  <th scope="col" className="py-2 pl-3">Active</th>
                </tr>
              </thead>
              <tbody>
                {org.users.map((u) => (
                  <tr key={u.email} className="border-t border-line">
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">{u.name}</th>
                    <td className="py-2.5 px-3 text-slate">{u.email}</td>
                    <td className="py-2.5 px-3 text-slate">{ROLE_LABELS[u.role] ?? u.role}</td>
                    <td className="py-2.5 pl-3">
                      {u.active ? <span className="text-sage">Yes</span> : <span className="text-slate">No</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DashCard>

      {org.pendingInvitations.length > 0 && (
        <DashCard title="Pending invitations" className="mt-6">
          <ul className="space-y-2 text-sm">
            {org.pendingInvitations.map((inv) => (
              <li key={inv.email} className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-navy">
                  {inv.email} <Badge variant="outline" className="ml-1">{ROLE_LABELS[inv.role] ?? inv.role}</Badge>
                </span>
                <span className="text-xs text-slate">invited {formatDate(inv.invitedAt)}</span>
              </li>
            ))}
          </ul>
        </DashCard>
      )}

      {org.importRuns.length > 0 && (
        <DashCard title="Import history" description="Most recent bulk uploads." className="mt-6">
          <ul className="space-y-2 text-sm">
            {org.importRuns.map((r) => (
              <li key={r.filename} className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-navy">
                  {r.filename}{" "}
                  <span className="text-slate">— created {r.created}, skipped {r.skipped}, errored {r.errored}</span>
                </span>
                <span className="text-xs text-slate">{formatDate(r.at)}</span>
              </li>
            ))}
          </ul>
        </DashCard>
      )}
    </>
  );
}

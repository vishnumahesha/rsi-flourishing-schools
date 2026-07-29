import Link from "next/link";
import { PageHeading, DemoNotice, StatCard } from "@/components/dashboard/primitives";
import { getConsoleOrgs } from "@/lib/dashboard/console";
import { Building2, Network, Activity, FileSignature, ScrollText, Library } from "lucide-react";

const CARDS = [
  { href: "/dashboard/console/organizations", icon: Building2, title: "Organizations", desc: "Directory of partner schools — onboard and drill in." },
  { href: "/dashboard/console/network/analytics", icon: Network, title: "Network analytics", desc: "Aggregate, anonymized flourishing across schools." },
  { href: "/dashboard/console/network/ingestion", icon: Activity, title: "Ingestion status", desc: "Which schools have uploaded results this cycle." },
  { href: "/dashboard/console/contracts", icon: FileSignature, title: "Contracts & renewals", desc: "Contract dates and renewal alerts." },
  { href: "/dashboard/console/audit-log", icon: ScrollText, title: "Audit log", desc: "Security-significant events across the platform." },
  { href: "/dashboard/console/knowledge-base", icon: Library, title: "Knowledge base", desc: "Sources the AI coach draws on." },
];

export default async function ConsoleHome() {
  const orgs = await getConsoleOrgs();
  const active = orgs.filter((o) => o.status === "active").length;
  const suspended = orgs.filter((o) => o.status === "suspended").length;

  return (
    <>
      <PageHeading
        title="Platform operations"
        description="Onboard schools, monitor activity, and support partners across the network."
      />
      <DemoNotice>
        Sample platform console — every organization, contract, and event shown is placeholder data.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Partner schools" value={orgs.length} icon={Building2} />
        <StatCard label="Active" value={active} />
        <StatCard label="Suspended" value={suspended} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map(({ href, icon: Icon, title, desc }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-2xl border border-line bg-surface p-5 shadow-soft transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
          >
            <Icon className="h-5 w-5 text-crimson" />
            <h3 className="mt-2 font-display text-base text-navy">{title}</h3>
            <p className="mt-1 text-sm text-slate">{desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

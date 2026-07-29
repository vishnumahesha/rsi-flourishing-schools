import { PageHeading, DashCard, DemoNotice, EmptyState } from "@/components/dashboard/primitives";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { getResource } from "@/lib/content/resources";
import { getAdminPlan } from "@/lib/dashboard/admin-sub";
import Link from "next/link";
import { ChevronRight, Target } from "lucide-react";

const linkedResources: Record<string, string[]> = {
  belonging: ["morning-belonging-circles"],
  staff_capacity: ["gratitude-journaling-practice"],
  student_wellbeing: ["gratitude-journaling-practice"],
};

export default async function GrowthPlan() {
  const data = await getAdminPlan();
  return (
    <>
      <PageHeading
        title="Growth plan"
        description="Each focus area pairs a measurable goal with low-lift practices from the resource library."
      />
      {data.isDemo && <DemoNotice />}
      {data.growthAreas.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No growth areas yet"
          description="Run an AI analysis of your school to draft a set of focus areas and low-lift practices."
          cta={{ label: "Run AI analysis", href: "/dashboard/admin/analysis" }}
        />
      ) : (
        <div className="space-y-5">
          {data.growthAreas.map((g) => {
          const slugs = linkedResources[g.domain] ?? [];
          return (
            <DashCard key={g.id} title={g.title} action={<Badge variant={g.planning ? "muted" : "gold"}>{g.statusLabel}</Badge>}>
              <div className="mb-4 max-w-md">
                <div className="mb-1 flex justify-between text-xs text-slate">
                  <span>Progress</span>
                  <span>{g.progress}%</span>
                </div>
                <Progress value={g.progress} />
              </div>
              {slugs.length > 0 && (
                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate">Linked practices</div>
                  <ul className="divide-y divide-line rounded-lg border border-line">
                    {slugs.map((slug) => {
                      const r = getResource(slug);
                      if (!r) return null;
                      return (
                        <li key={slug}>
                          <Link href={`/resources/${slug}`} className="flex items-center justify-between px-3 py-2.5 text-sm hover:bg-paper">
                            <span className="font-medium text-navy">{r.title}</span>
                            <ChevronRight className="h-4 w-4 text-slate" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </DashCard>
          );
          })}
        </div>
      )}
    </>
  );
}

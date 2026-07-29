import Link from "next/link";
import { PageHeading, DashCard, StatCard, DemoNotice } from "@/components/dashboard/primitives";
import { ScoreBars } from "@/components/dashboard/wellbeing/ScoreBars";
import { CycleChecklist } from "@/components/dashboard/workspace/CycleChecklist";
import { AdoptionScoreboard } from "@/components/dashboard/workspace/AdoptionScoreboard";
import { getWorkspaceOverview } from "@/lib/dashboard/workspace";
import { Activity, Users, Target, Lightbulb } from "lucide-react";

export default async function WorkspacePage() {
  const data = await getWorkspaceOverview();
  const yoy = data.yoyDelta;

  return (
    <>
      <PageHeading
        title={data.school}
        description={`School workspace · ${data.periodName}`}
        action={
          <Link
            href="/dashboard/admin/goals"
            className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-sm font-semibold text-ivory hover:bg-crimson-strong"
          >
            Review goals
          </Link>
        }
      />
      <DemoNotice>
        Overview built from the sample survey, goals, and interventions — the numbers match the Student
        Wellbeing dashboard and the Interventions library.
      </DemoNotice>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Flourishing index"
          value={data.flourishingIndex.toFixed(1)}
          hint={`${yoy >= 0 ? "▲" : "▼"} ${Math.abs(yoy).toFixed(1)} vs last year`}
          icon={Activity}
        />
        <StatCard label="Educators active" value={`${data.educatorsActive}/${data.educatorsTotal}`} icon={Users} />
        <StatCard
          label="Goals finalized"
          value={data.goalsFinalized}
          hint={data.goalsInReview > 0 ? `${data.goalsInReview} in review` : "none in review"}
          icon={Target}
        />
        <StatCard
          label="Interventions adopted"
          value={data.interventionsAdopted}
          hint={`across ${data.goalsCovered} goals`}
          icon={Lightbulb}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <DashCard
          title="Flourishing snapshot"
          description="School-wide, six domains."
          className="lg:col-span-2"
          action={
            <Link href="/dashboard/admin/wellbeing" className="text-sm font-semibold text-crimson hover:underline">
              Wellbeing ▸
            </Link>
          }
        >
          <ScoreBars scores={data.flourishing} />
        </DashCard>
        <CycleChecklist items={data.checklist} completeness={data.completeness} />
      </div>

      <div className="mt-6">
        <AdoptionScoreboard
          goalsOnTrack={data.goalsOnTrack}
          goalsFinalized={data.goalsFinalized}
          adoptionRatePct={data.adoptionRatePct}
          checkIns30d={data.checkIns30d}
          mostAdopted={data.mostAdopted}
          educatorsNoAdoption={data.educatorsNoAdoption}
        />
      </div>
    </>
  );
}

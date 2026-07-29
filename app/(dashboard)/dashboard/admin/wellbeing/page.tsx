import {
  PageHeading,
  DashCard,
  StatCard,
  DemoNotice,
  EmptyState,
} from "@/components/dashboard/primitives";
import { getStudentWellbeing } from "@/lib/dashboard/wellbeing";
import { FlourishingRadar } from "@/components/dashboard/wellbeing/FlourishingRadar";
import { ScoreBars } from "@/components/dashboard/wellbeing/ScoreBars";
import { StrengthGrid } from "@/components/dashboard/wellbeing/StrengthGrid";
import { BreakdownTable } from "@/components/dashboard/wellbeing/BreakdownTable";
import { Activity, Users, ClipboardCheck, TrendingDown } from "lucide-react";

export default async function StudentWellbeingPage() {
  const data = await getStudentWellbeing();
  const hasData =
    data.flourishing.length > 0 ||
    data.community.length > 0 ||
    data.strengths.length > 0;

  return (
    <>
      <PageHeading
        title="Student wellbeing"
        description={`Flourishing survey results for ${data.school} · ${data.period.name}.`}
      />
      {data.isDemo && (
        <DemoNotice>
          Sample survey results for a fictional school. Any figure based on fewer
          than {data.threshold} responses is hidden (—) to protect student
          privacy.
        </DemoNotice>
      )}

      {!hasData ? (
        <EmptyState
          icon={Activity}
          title="No survey results yet"
          description="Upload a survey period to see flourishing scores, community wellbeing, and character strengths."
        />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Flourishing index"
              value={data.flourishingIndex.toFixed(1)}
              hint="of 10 · school-wide"
              icon={Activity}
            />
            <StatCard
              label="Community wellbeing"
              value={data.communityIndex.toFixed(1)}
              hint="of 10 · school-wide"
              icon={Users}
            />
            <StatCard
              label="Respondents"
              value={data.respondents}
              hint="this period"
              icon={ClipboardCheck}
            />
            <StatCard
              label="Lowest domain"
              value={data.lowestDomain ? data.lowestDomain.value.toFixed(1) : "—"}
              hint={data.lowestDomain?.label}
              icon={TrendingDown}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <DashCard
              title="Flourishing profile"
              description="The six flourishing domains, school-wide."
            >
              <FlourishingRadar domains={data.flourishing} />
            </DashCard>
            <DashCard title="Flourishing domains">
              <ScoreBars scores={data.flourishing} />
            </DashCard>
          </div>

          <DashCard title="Community wellbeing">
            <ScoreBars scores={data.community} />
          </DashCard>

          <DashCard
            title="Character strengths"
            description="VIA strengths present in this report."
          >
            <StrengthGrid scores={data.strengths} />
          </DashCard>

          <DashCard
            title="Breakdowns"
            description="Flourishing scores by group. Small groups are hidden for privacy."
          >
            <BreakdownTable breakdowns={data.breakdowns} />
            <p className="mt-4 text-xs text-slate">
              Figures based on fewer than {data.threshold} responses are shown as
              &ldquo;—&rdquo; to protect the privacy of small groups of students.
            </p>
          </DashCard>
        </div>
      )}
    </>
  );
}

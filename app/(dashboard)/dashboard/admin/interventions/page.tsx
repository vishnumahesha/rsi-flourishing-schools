import { PageHeading, DemoNotice } from "@/components/dashboard/primitives";
import { getInterventions } from "@/lib/dashboard/interventions";
import { getGoals } from "@/lib/dashboard/goals";
import { getStudentWellbeing } from "@/lib/dashboard/wellbeing";
import { InterventionsLibrary } from "@/components/dashboard/interventions/InterventionsLibrary";

export default async function InterventionsPage() {
  const [interventions, goals, wellbeing] = await Promise.all([
    getInterventions(),
    getGoals(),
    getStudentWellbeing(),
  ]);
  const finalizedGoals = goals.filter((g) => g.status === "finalized");
  const lowest = wellbeing.lowestDomain;

  return (
    <>
      <PageHeading
        title="Interventions"
        description="Browse evidence-informed practices and adopt them to your finalized goals."
      />
      <DemoNotice>
        Sample intervention library. Evidence notes are example content, and adopt/save actions are not
        saved.
      </DemoNotice>
      <InterventionsLibrary
        interventions={interventions}
        goals={finalizedGoals}
        lowestDomainKey={lowest?.key ?? null}
        lowestDomainLabel={lowest?.label ?? null}
      />
    </>
  );
}

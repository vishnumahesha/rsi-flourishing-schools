import { PageHeading, DemoNotice, EmptyState } from "@/components/dashboard/primitives";
import { getGoals } from "@/lib/dashboard/goals";
import { GoalsReview } from "@/components/dashboard/goals/GoalsReview";
import { Target } from "lucide-react";

export default async function GoalsPage() {
  const goals = await getGoals();

  return (
    <>
      <PageHeading
        title="Goals"
        description="Review AI-recommended improvement goals, then accept, edit, or finalize them."
      />
      <DemoNotice>
        Sample goals drawn from the demo survey results. Every action here is local to this screen.
      </DemoNotice>

      {goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="No goals yet"
          description="Analyze your survey results to get recommended improvement goals."
        />
      ) : (
        <GoalsReview initialGoals={goals} />
      )}
    </>
  );
}

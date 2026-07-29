import { PageHeading, DemoNotice } from "@/components/dashboard/primitives";
import { AnnualCycleView } from "@/components/dashboard/workspace/AnnualCycleView";
import { getAnnualCycle } from "@/lib/dashboard/workspace";

// Staleness is computed from the current date, so render per-request rather
// than freezing the "months old" figure at build time.
export const dynamic = "force-dynamic";

export default async function AnnualCyclePage() {
  const data = await getAnnualCycle();

  return (
    <>
      <PageHeading
        title="Annual cycle"
        description="Track survey periods over time and compare year-over-year trends."
      />
      <DemoNotice>
        Sample periods and trends derived from the demo survey. Cycle actions are not saved.
      </DemoNotice>
      <AnnualCycleView
        periods={data.periods}
        trend={data.trend}
        stale={data.stale}
        monthsSinceLatest={data.monthsSinceLatest}
      />
    </>
  );
}

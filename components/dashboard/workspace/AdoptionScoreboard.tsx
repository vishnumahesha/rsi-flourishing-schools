import { DashCard, StatCard } from "@/components/dashboard/primitives";
import { Progress } from "@/components/ui/progress";
import type { MostAdopted } from "@/lib/dashboard/workspace";

interface Props {
  goalsOnTrack: number;
  goalsFinalized: number;
  adoptionRatePct: number;
  checkIns30d: number;
  mostAdopted: MostAdopted[];
  educatorsNoAdoption: number;
}

export function AdoptionScoreboard({
  goalsOnTrack,
  goalsFinalized,
  adoptionRatePct,
  checkIns30d,
  mostAdopted,
  educatorsNoAdoption,
}: Props) {
  const max = mostAdopted[0]?.count ?? 1;
  return (
    <DashCard title="Intervention adoption">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Goals on track" value={`${goalsOnTrack} / ${goalsFinalized}`} />
        <StatCard label="Adoption rate" value={`${adoptionRatePct}%`} />
        <StatCard label="Check-ins / 30d" value={checkIns30d} />
      </div>

      <div className="mt-5">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate">
          Most-adopted this cycle
        </div>
        {mostAdopted.length === 0 ? (
          <p className="text-sm text-slate">No interventions adopted yet this cycle.</p>
        ) : (
          <ul className="space-y-2.5">
            {mostAdopted.map((m) => (
              <li key={m.title} className="flex items-center gap-3 text-sm">
                <span className="w-40 shrink-0 truncate text-navy" title={m.title}>
                  {m.title}
                </span>
                <Progress value={(m.count / max) * 100} className="flex-1" barClassName="bg-crimson" />
                <span className="w-6 shrink-0 text-right tabular-nums text-slate">{m.count}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {educatorsNoAdoption > 0 && (
        <p className="mt-4 rounded-lg bg-paper px-3 py-2 text-xs text-slate">
          {educatorsNoAdoption} educator{educatorsNoAdoption === 1 ? "" : "s"} haven&rsquo;t adopted an
          intervention yet — an opportunity to offer support, not a flag.
        </p>
      )}
    </DashCard>
  );
}

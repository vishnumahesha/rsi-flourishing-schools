import { Suppressed } from "./Suppressed";
import type { DomainScore } from "@/lib/dashboard/wellbeing";

// VIA character strengths as a compact grid of score cells (not a chart) —
// matches how the reference project renders its 24-strength view.
export function StrengthGrid({ scores }: { scores: DomainScore[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {scores.map((d) => (
        <li
          key={d.key}
          className="rounded-xl border border-line bg-paper px-3.5 py-3"
        >
          <div className="text-2xl font-display tabular-nums text-navy">
            {d.suppressed ? <Suppressed /> : d.value.toFixed(1)}
          </div>
          <div className="mt-0.5 text-xs font-medium text-slate">{d.label}</div>
        </li>
      ))}
    </ul>
  );
}

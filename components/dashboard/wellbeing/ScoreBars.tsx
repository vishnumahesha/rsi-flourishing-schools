import { Progress } from "@/components/ui/progress";
import { Suppressed } from "./Suppressed";
import type { DomainScore } from "@/lib/dashboard/wellbeing";

// Score-band colour: strong (sage), moderate (gold), needs attention (crimson).
function barColor(value: number): string {
  if (value >= 7.5) return "bg-sage";
  if (value >= 6) return "bg-gold";
  return "bg-crimson";
}

export function ScoreBars({ scores }: { scores: DomainScore[] }) {
  return (
    <ul className="space-y-4">
      {scores.map((d) => (
        <li key={d.key}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-navy">{d.label}</span>
            <span className="shrink-0 text-sm tabular-nums text-navy">
              {d.suppressed ? (
                <Suppressed />
              ) : (
                <>
                  <span className="font-semibold">{d.value.toFixed(1)}</span>
                  <span className="text-xs font-normal text-slate">
                    {" "}
                    /10 · n={d.responseCount}
                  </span>
                </>
              )}
            </span>
          </div>
          <Progress
            value={d.suppressed ? 0 : d.value * 10}
            barClassName={d.suppressed ? "bg-transparent" : barColor(d.value)}
          />
        </li>
      ))}
    </ul>
  );
}

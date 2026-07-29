"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Suppressed } from "./Suppressed";
import { SUPPRESSION_THRESHOLD, type BreakdownView } from "@/lib/dashboard/wellbeing";

export function BreakdownTable({ breakdowns }: { breakdowns: BreakdownView[] }) {
  const [active, setActive] = useState(0);
  const view = breakdowns[active];
  if (!view) return null;

  return (
    <div>
      {breakdowns.length > 1 && (
        <div
          role="group"
          aria-label="Break scores down by"
          className="mb-4 flex flex-wrap gap-2"
        >
          {breakdowns.map((b, i) => {
            const isActive = i === active;
            return (
              <button
                key={b.dimension}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2",
                  isActive
                    ? "border-crimson bg-crimson-soft text-crimson"
                    : "border-line-strong text-slate hover:border-navy/30 hover:bg-navy/5",
                )}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            Flourishing index {view.label.toLowerCase()}. Groups with fewer than{" "}
            {SUPPRESSION_THRESHOLD} responses are hidden to protect student privacy.
          </caption>
          <thead>
            <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
              <th scope="col" className="py-2 pr-3">Group</th>
              <th scope="col" className="py-2 px-3 text-right">Respondents</th>
              <th scope="col" className="py-2 pl-3 text-right">Flourishing index</th>
            </tr>
          </thead>
          <tbody>
            {view.groups.map((g) => (
              <tr key={g.value} className="border-t border-line">
                <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">
                  {g.value}
                </th>
                <td className="py-2.5 px-3 text-right tabular-nums text-slate">
                  {g.responseCount}
                </td>
                <td className="py-2.5 pl-3 text-right tabular-nums text-navy">
                  {g.suppressed || g.index === null ? (
                    <Suppressed />
                  ) : (
                    <span className="font-semibold">{g.index.toFixed(1)}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

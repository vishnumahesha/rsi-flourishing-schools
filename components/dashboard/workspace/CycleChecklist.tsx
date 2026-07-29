import Link from "next/link";
import { DashCard } from "@/components/dashboard/primitives";
import { Progress } from "@/components/ui/progress";
import { Check, Info } from "lucide-react";
import type { OverviewChecklistItem } from "@/lib/dashboard/workspace";

export function CycleChecklist({
  items,
  completeness,
}: {
  items: OverviewChecklistItem[];
  completeness: number;
}) {
  const nextTodo = items.find((i) => !i.done);
  return (
    <DashCard title="This cycle">
      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs text-slate">
          <span>Progress</span>
          <span className="tabular-nums">{completeness}%</span>
        </div>
        <Progress value={completeness} barClassName="bg-sage" />
      </div>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2 text-sm">
            <span
              aria-hidden
              className={
                it.done
                  ? "grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage/20 text-sage"
                  : "grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line-strong text-slate"
              }
            >
              {it.done ? <Check className="h-3 w-3" /> : null}
            </span>
            {it.done ? (
              <span className="text-slate line-through">{it.label}</span>
            ) : (
              <Link
                href={it.href}
                className="rounded text-navy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                {it.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {nextTodo && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-gold-soft bg-gold-soft/30 px-3 py-2.5 text-xs text-navy">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
          <p>
            Next up:{" "}
            <Link href={nextTodo.href} className="font-medium underline">
              {nextTodo.label.toLowerCase()}
            </Link>
            .
          </p>
        </div>
      )}
    </DashCard>
  );
}

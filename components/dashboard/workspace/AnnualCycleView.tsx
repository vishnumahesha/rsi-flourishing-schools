"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { cn, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldShell } from "@/components/forms/field-helpers";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DashCard } from "@/components/dashboard/primitives";
import {
  TREND_MEASURES,
  trendValueFor,
  type AnnualCycle,
} from "@/lib/dashboard/workspace";
import { CalendarClock } from "lucide-react";

export function AnnualCycleView({ periods, trend, stale, monthsSinceLatest }: AnnualCycle) {
  const [measure, setMeasure] = useState("__index__");
  const [staleDismissed, setStaleDismissed] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [cycleNote, setCycleNote] = useState<string | null>(null);

  const trendValues = useMemo(
    () => trend.map((p) => ({ name: p.periodName, value: trendValueFor(p, measure) })),
    [trend, measure],
  );
  const first = trendValues[0]?.value;
  const last = trendValues[trendValues.length - 1]?.value;
  const delta = first != null && last != null ? Math.round((last - first) * 10) / 10 : null;

  return (
    <div className="space-y-6">
      {stale && !staleDismissed && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-soft bg-gold-soft/30 px-5 py-4">
          <div className="flex items-start gap-2.5">
            <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="text-sm font-semibold text-navy">Time for fresh results?</p>
              <p className="text-xs text-slate">Your latest survey is about {monthsSinceLatest} months old.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setStaleDismissed(true)}>
              Remind me later
            </Button>
            <Button size="sm" asChild>
              <Link href="/dashboard/admin/workspace/upload">Upload new results</Link>
            </Button>
          </div>
        </div>
      )}

      {cycleNote && (
        <p className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate">{cycleNote}</p>
      )}

      <DashCard
        title="Year-over-year trend"
        description="Pick a measure to compare across survey periods."
        action={
          <Button size="sm" variant="outline" onClick={() => setStartOpen(true)}>
            Start new cycle
          </Button>
        }
      >
        {trend.length < 2 ? (
          <p className="text-sm text-slate">Trends appear once you have two or more survey periods.</p>
        ) : (
          <div className="space-y-4">
            <div role="group" aria-label="Trend measure" className="flex flex-wrap gap-1.5">
              {TREND_MEASURES.map((m) => {
                const active = measure === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMeasure(m.value)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2",
                      active
                        ? "border-crimson bg-crimson-soft text-crimson"
                        : "border-line text-slate hover:border-navy/30 hover:bg-navy/5",
                    )}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {trendValues.map((t) => (
                <div key={t.name} className="flex items-center gap-3 text-sm">
                  <span className="w-28 shrink-0 text-slate">{t.name}</span>
                  <Progress
                    value={t.value != null ? (t.value / 10) * 100 : 0}
                    className="flex-1"
                    barClassName="bg-navy"
                  />
                  <span className="w-10 shrink-0 text-right tabular-nums text-navy">
                    {t.value != null ? t.value.toFixed(1) : "—"}
                  </span>
                </div>
              ))}
            </div>

            {delta != null && (
              <p className="text-xs text-slate">
                Change:{" "}
                <span className={cn("font-semibold", delta >= 0 ? "text-sage" : "text-crimson")}>
                  {delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}
                </span>{" "}
                across {trendValues.length} periods.
              </p>
            )}
          </div>
        )}
      </DashCard>

      <DashCard title="Survey periods">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th scope="col" className="py-2 pr-3">Period</th>
                <th scope="col" className="py-2 px-3">Status</th>
                <th scope="col" className="py-2 pl-3 text-right">Records</th>
              </tr>
            </thead>
            <tbody>
              {periods.map((p) => (
                <tr key={p.id} className="border-t border-line align-top">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">
                    {p.name}
                    <span className="block text-xs font-normal text-slate">
                      uploaded {formatDate(p.uploadedAt)}
                    </span>
                  </th>
                  <td className="py-2.5 px-3">
                    <Badge variant={p.isCurrent ? "success" : "muted"}>
                      {p.isCurrent ? "Current" : "Archived"}
                    </Badge>
                  </td>
                  <td className="py-2.5 pl-3 text-right tabular-nums text-slate">{p.records}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate">
          Prior periods are preserved for comparison — starting a new cycle archives, never deletes.
        </p>
      </DashCard>

      <StartCycleDialog
        open={startOpen}
        onClose={() => setStartOpen(false)}
        onSubmit={() => {
          setStartOpen(false);
          setCycleNote("Sample walkthrough — no new cycle was created and nothing was saved.");
        }}
      />
    </div>
  );
}

function StartCycleDialog({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [name, setName] = useState("2026–27 Annual");
  const [carry, setCarry] = useState(true);
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start a new cycle</DialogTitle>
          <DialogDescription>
            Would create a new current period and archive the rest. Sample — nothing is saved.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <FieldShell label="Cycle name">
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </FieldShell>
          <label className="flex items-center gap-2 text-sm text-navy">
            <Checkbox checked={carry} onCheckedChange={(v) => setCarry(Boolean(v))} />
            Carry forward this year&rsquo;s finalized goals
          </label>
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={onSubmit}>
            Start cycle
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

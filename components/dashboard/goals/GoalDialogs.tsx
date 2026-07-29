"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FieldShell } from "@/components/forms/field-helpers";
import { cn } from "@/lib/utils";
import type { Goal } from "@/lib/dashboard/goals";

// ── Edit ─────────────────────────────────────────────────────────────────────
export function EditGoalDialog({
  goal,
  onSave,
  onClose,
}: {
  goal: Goal | null;
  onSave: (updated: Goal) => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={goal !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        {goal && <EditForm key={goal.id} goal={goal} onSave={onSave} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function EditForm({ goal, onSave, onClose }: { goal: Goal; onSave: (g: Goal) => void; onClose: () => void }) {
  const [title, setTitle] = useState(goal.title);
  const [description, setDescription] = useState(goal.description);
  const [targetValue, setTargetValue] = useState(String(goal.targetValue));
  const [targetDate, setTargetDate] = useState(goal.targetDate);

  const save = () => {
    const tv = Number(targetValue);
    onSave({
      ...goal,
      title: title.trim() || goal.title,
      description,
      targetValue: Number.isNaN(tv) ? goal.targetValue : Math.max(0, Math.min(10, tv)),
      targetDate,
    });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Edit goal</DialogTitle>
        <DialogDescription>Adjust the goal before finalizing. Sample only — changes are not saved.</DialogDescription>
      </DialogHeader>
      <div className="space-y-4">
        <FieldShell label="Title">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </FieldShell>
        <FieldShell label="Description">
          <Textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </FieldShell>
        <div className="grid grid-cols-2 gap-3">
          <FieldShell label="Target (0–10)">
            <Input type="number" min={0} max={10} step={0.1} value={targetValue} onChange={(e) => setTargetValue(e.target.value)} />
          </FieldShell>
          <FieldShell label="Target date">
            <Input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
          </FieldShell>
        </div>
      </div>
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
        <Button size="sm" onClick={save}>Save changes</Button>
      </div>
    </>
  );
}

// ── Dismiss ──────────────────────────────────────────────────────────────────
const DISMISS_REASONS = ["Not a priority now", "Already addressed", "Needs more data", "Other"];

export function DismissGoalDialog({
  goal,
  onConfirm,
  onClose,
}: {
  goal: Goal | null;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}) {
  const [reason, setReason] = useState<string | null>(null);

  return (
    <Dialog
      open={goal !== null}
      onOpenChange={(o) => {
        if (!o) {
          setReason(null);
          onClose();
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dismiss this goal?</DialogTitle>
          <DialogDescription>
            {goal ? `“${goal.title}” will move to Dismissed. Optionally note why.` : ""}
          </DialogDescription>
        </DialogHeader>
        <div role="group" aria-label="Reason for dismissing" className="flex flex-wrap gap-2">
          {DISMISS_REASONS.map((r) => {
            const active = reason === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => setReason(active ? null : r)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2",
                  active
                    ? "border-crimson bg-crimson-soft text-crimson"
                    : "border-line-strong text-slate hover:border-navy/30 hover:bg-navy/5",
                )}
              >
                {r}
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={() => { setReason(null); onClose(); }}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={() => { onConfirm(reason ?? ""); setReason(null); }}>
            Dismiss goal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── Bulk finalize ────────────────────────────────────────────────────────────
export function FinalizeGoalsDialog({
  open,
  count,
  onConfirm,
  onClose,
}: {
  open: boolean;
  count: number;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Finalize {count} {count === 1 ? "goal" : "goals"}?</DialogTitle>
          <DialogDescription>
            Finalized goals would become visible to educators. This is a sample — nothing is saved.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
          <Button size="sm" onClick={onConfirm}>Finalize</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

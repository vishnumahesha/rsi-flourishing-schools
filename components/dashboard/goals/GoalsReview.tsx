"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GoalCard, type ReviewState } from "./GoalCard";
import { EditGoalDialog, DismissGoalDialog, FinalizeGoalsDialog } from "./GoalDialogs";
import type { Goal } from "@/lib/dashboard/goals";
import { Info, Sparkles } from "lucide-react";

function initialState(g: Goal): ReviewState {
  if (g.status === "finalized") return "finalized";
  if (g.status === "archived") return "dismissed";
  return g.aiRecommended ? "review" : "accepted";
}

export function GoalsReview({ initialGoals }: { initialGoals: Goal[] }) {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [states, setStates] = useState<Record<string, ReviewState>>(() =>
    Object.fromEntries(initialGoals.map((g) => [g.id, initialState(g)])),
  );
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [dismissReasons, setDismissReasons] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<Goal | null>(null);
  const [dismissing, setDismissing] = useState<Goal | null>(null);
  const [finalizeOpen, setFinalizeOpen] = useState(false);

  const review = goals.filter((g) => states[g.id] === "review" || states[g.id] === "accepted");
  const finalized = goals.filter((g) => states[g.id] === "finalized");
  const dismissed = goals.filter((g) => states[g.id] === "dismissed");

  const setState = (id: string, s: ReviewState) => setStates((prev) => ({ ...prev, [id]: s }));

  const toggleSelect = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const saveEdit = (updated: Goal) => {
    setGoals((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    setEditing(null);
  };

  const confirmDismiss = (reason: string) => {
    if (!dismissing) return;
    const id = dismissing.id;
    setState(id, "dismissed");
    setDismissReasons((prev) => {
      const next = { ...prev };
      if (reason) next[id] = reason;
      else delete next[id];
      return next;
    });
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setDismissing(null);
  };

  const restore = (id: string) => {
    setState(id, "review");
    setDismissReasons((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const confirmFinalize = () => {
    setStates((prev) => {
      const next = { ...prev };
      selected.forEach((id) => {
        next[id] = "finalized";
      });
      return next;
    });
    setSelected(new Set());
    setFinalizeOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
        <p>
          Sample workspace. Accept, edit, dismiss, and finalize update this screen only and reset on
          refresh — nothing is saved to a server.
        </p>
      </div>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-lg text-navy">
            <Sparkles className="h-4 w-4 text-crimson" /> AI-recommended goals
          </h2>
          {selected.size > 0 && (
            <Button size="sm" onClick={() => setFinalizeOpen(true)}>
              Finalize {selected.size} selected
            </Button>
          )}
        </div>
        {review.length === 0 ? (
          <p className="text-sm text-slate">No goals awaiting review.</p>
        ) : (
          <div className="space-y-4">
            {review.map((g) => (
              <GoalCard
                key={g.id}
                goal={g}
                state={states[g.id]}
                selected={selected.has(g.id)}
                onToggleSelect={toggleSelect}
                onAccept={(id) => setState(id, "accepted")}
                onEdit={setEditing}
                onDismiss={setDismissing}
              />
            ))}
          </div>
        )}
      </section>

      {finalized.length > 0 && (
        <section>
          <h2 className="mb-3 font-display text-lg text-navy">Finalized goals</h2>
          <div className="space-y-4">
            {finalized.map((g) => (
              <GoalCard
                key={g.id}
                goal={g}
                state="finalized"
                selected={false}
                onToggleSelect={() => {}}
                onAccept={() => {}}
                onEdit={() => {}}
                onDismiss={() => {}}
              />
            ))}
          </div>
        </section>
      )}

      {dismissed.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate">
            Dismissed ({dismissed.length})
          </h2>
          <ul className="space-y-1 text-sm text-slate">
            {dismissed.map((g) => (
              <li key={g.id} className="flex flex-wrap items-center gap-2">
                <span className="line-through">{g.title}</span>
                {dismissReasons[g.id] && (
                  <span className="text-xs text-slate">— {dismissReasons[g.id]}</span>
                )}
                <button
                  type="button"
                  onClick={() => restore(g.id)}
                  aria-label={`Restore “${g.title}”`}
                  className="rounded text-xs font-medium text-crimson hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  Restore
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <EditGoalDialog goal={editing} onSave={saveEdit} onClose={() => setEditing(null)} />
      <DismissGoalDialog goal={dismissing} onConfirm={confirmDismiss} onClose={() => setDismissing(null)} />
      <FinalizeGoalsDialog
        open={finalizeOpen}
        count={selected.size}
        onConfirm={confirmFinalize}
        onClose={() => setFinalizeOpen(false)}
      />
    </div>
  );
}

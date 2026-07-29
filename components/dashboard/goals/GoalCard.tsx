import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { confidenceTier, goalMeasureLabel, type Goal } from "@/lib/dashboard/goals";
import { formatDate } from "@/lib/utils";
import { Check, Pencil, X } from "lucide-react";

export type ReviewState = "review" | "accepted" | "finalized" | "dismissed";

interface Props {
  goal: Goal;
  state: ReviewState;
  selected: boolean;
  onToggleSelect: (id: string) => void;
  onAccept: (id: string) => void;
  onEdit: (goal: Goal) => void;
  onDismiss: (goal: Goal) => void;
}

export function GoalCard({ goal, state, selected, onToggleSelect, onAccept, onEdit, onDismiss }: Props) {
  const selectable = state === "review" || state === "accepted";
  const tier = goal.aiRecommended ? confidenceTier(goal.aiConfidence) : null;

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
      <div className="flex items-start gap-3">
        {selectable && (
          <Checkbox
            checked={selected}
            onCheckedChange={() => onToggleSelect(goal.id)}
            aria-label={`Select “${goal.title}” for finalizing`}
            className="mt-1"
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base text-navy">{goal.title}</h3>
            {state === "accepted" && <Badge variant="crimson">Accepted</Badge>}
            {state === "finalized" && <Badge variant="success">Finalized</Badge>}
            {goal.aiRecommended && <Badge variant="outline">AI-recommended</Badge>}
            {tier && (
              <Badge variant={tier.variant} className="ml-auto">
                {tier.label}
              </Badge>
            )}
          </div>

          <p className="mt-1.5 text-sm text-slate">{goal.description}</p>

          <p className="mt-2 text-xs text-slate">
            Target: <span className="font-medium text-navy">{goalMeasureLabel(goal.measureKey)}</span> →{" "}
            <span className="tabular-nums">{goal.targetValue.toFixed(1)}/10</span> by {formatDate(goal.targetDate)}
          </p>

          {goal.aiRationale && (
            <p className="mt-3 rounded-lg border border-line bg-paper px-3 py-2 text-xs text-slate">
              <span className="font-semibold text-navy">Why this goal: </span>
              {goal.aiRationale}
            </p>
          )}

          {goal.aiCitations.length > 0 && (
            <p className="mt-2 text-[0.7rem] text-slate">
              Based on: {goal.aiCitations.join(" · ")}
            </p>
          )}

          {selectable && (
            <div className="mt-4 flex flex-wrap gap-2">
              {state === "review" && (
                <Button size="sm" variant="subtle" onClick={() => onAccept(goal.id)}>
                  <Check /> Accept
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={() => onEdit(goal)}>
                <Pencil /> Edit
              </Button>
              <Button size="sm" variant="ghost" onClick={() => onDismiss(goal)}>
                <X /> Dismiss
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/select";
import { CATEGORY_LABELS, humanizeKey, type Intervention } from "@/lib/content/interventions";
import { PROVENANCE_LABELS } from "@/lib/dashboard/interventions";
import type { Goal } from "@/lib/dashboard/goals";
import { Bookmark, BookmarkCheck, Star } from "lucide-react";

interface Props {
  intervention: Intervention | null;
  goals: Goal[]; // finalized goals available to adopt against
  lowestDomainKey: string | null;
  lowestDomainLabel: string | null;
  adoptedGoalId: string | null;
  saved: boolean;
  preferred: boolean;
  onClose: () => void;
  onAdopt: (goalId: string) => void;
  onToggleSave: () => void;
  onTogglePreferred: () => void;
}

export function InterventionDetailDialog(props: Props) {
  const { intervention: it, onClose } = props;
  return (
    <Dialog open={it !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        {it && <DetailBody key={it.id} {...props} intervention={it} />}
      </DialogContent>
    </Dialog>
  );
}

function DetailBody({
  intervention: it,
  goals,
  lowestDomainKey,
  adoptedGoalId,
  saved,
  preferred,
  onAdopt,
  onToggleSave,
  onTogglePreferred,
}: Props & { intervention: Intervention }) {
  const [goalId, setGoalId] = useState<string>(adoptedGoalId ?? goals[0]?.id ?? "");
  const adoptedGoal = goals.find((g) => g.id === adoptedGoalId) ?? null;
  const targetsLowest = lowestDomainKey ? it.flourishingDomains.includes(lowestDomainKey) : false;

  return (
    <>
      <DialogHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={it.provenance === "rsi_curated" ? "gold" : "outline"}>
            {PROVENANCE_LABELS[it.provenance]}
          </Badge>
          <Badge variant="muted">{CATEGORY_LABELS[it.category]}</Badge>
          {preferred && (
            <Badge variant="sage">
              <Star className="h-3 w-3" /> Preferred
            </Badge>
          )}
          {targetsLowest && <Badge variant="crimson">Targets lowest domain</Badge>}
        </div>
        <DialogTitle className="mt-1">{it.title}</DialogTitle>
        <DialogDescription>
          {it.gradeLevels} · {it.estimatedTime}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 text-sm">
        <p className="text-slate">{it.description}</p>

        <Section title="Materials">
          <p className="text-slate">{it.materials}</p>
        </Section>

        <Section title="Evidence (sample / example — not independently verified)">
          <p className="text-slate">{it.evidenceBasis}</p>
          {it.sourceName && <p className="mt-1 text-xs text-slate">Source: {it.sourceName}</p>}
        </Section>

        <TagGroup label="Flourishing domains" keys={it.flourishingDomains} />
        {it.communityDomains.length > 0 && <TagGroup label="Community wellbeing" keys={it.communityDomains} />}
        {it.viaStrengths.length > 0 && <TagGroup label="Character strengths" keys={it.viaStrengths} />}

        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="mb-2 text-sm font-semibold text-navy">Adopt to a goal</div>
          {adoptedGoal ? (
            <p className="text-slate">
              Adopted to <span className="font-medium text-navy">{adoptedGoal.title}</span>.{" "}
              <span className="text-xs">(sample — not saved)</span>
            </p>
          ) : goals.length === 0 ? (
            <p className="text-slate">No finalized goals yet. Finalize a goal first to adopt against it.</p>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="adopt-goal" className="sr-only">
                Goal to adopt against
              </label>
              <NativeSelect
                id="adopt-goal"
                value={goalId}
                onChange={(e) => setGoalId(e.target.value)}
                className="sm:flex-1"
              >
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.title}
                  </option>
                ))}
              </NativeSelect>
              <Button size="sm" onClick={() => goalId && onAdopt(goalId)}>
                Adopt
              </Button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={onToggleSave} aria-pressed={saved}>
            {saved ? <BookmarkCheck /> : <Bookmark />} {saved ? "Saved" : "Save"}
          </Button>
          <Button size="sm" variant="outline" onClick={onTogglePreferred} aria-pressed={preferred}>
            <Star /> {preferred ? "Preferred (school)" : "Mark preferred"}
          </Button>
        </div>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate">{title}</div>
      {children}
    </div>
  );
}

function TagGroup({ label, keys }: { label: string; keys: string[] }) {
  return (
    <Section title={label}>
      <div className="flex flex-wrap gap-1.5">
        {keys.map((k) => (
          <Badge key={k} variant="outline">
            {humanizeKey(k)}
          </Badge>
        ))}
      </div>
    </Section>
  );
}

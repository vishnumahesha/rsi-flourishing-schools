"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/select";
import { EmptyState } from "@/components/dashboard/primitives";
import { cn } from "@/lib/utils";
import { FLOURISHING_DOMAINS } from "@/lib/content/wellbeing";
import { interventionHaystack, scoreInterventionMatch, type Intervention } from "@/lib/dashboard/interventions";
import type { Goal } from "@/lib/dashboard/goals";
import { InterventionCard } from "./InterventionCard";
import { InterventionDetailDialog } from "./InterventionDetailDialog";
import { Info, Search, Sparkles } from "lucide-react";

interface Props {
  interventions: Intervention[];
  goals: Goal[]; // finalized goals
  lowestDomainKey: string | null;
  lowestDomainLabel: string | null;
}

export function InterventionsLibrary({ interventions, goals, lowestDomainKey, lowestDomainLabel }: Props) {
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("all");
  const [provenance, setProvenance] = useState("all");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [preferred, setPreferred] = useState<Set<string>>(
    () => new Set(interventions.filter((i) => i.preferred).map((i) => i.id)),
  );
  const [adoptions, setAdoptions] = useState<Record<string, string>>({});
  const [detail, setDetail] = useState<Intervention | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/) : [];
    return interventions
      .filter((it) => {
        if (domain !== "all" && !it.flourishingDomains.includes(domain)) return false;
        if (provenance !== "all" && it.provenance !== provenance) return false;
        if (q && !interventionHaystack(it).includes(q)) return false;
        return true;
      })
      .sort(
        (a, b) =>
          scoreInterventionMatch(b, tokens, lowestDomainKey) -
            scoreInterventionMatch(a, tokens, lowestDomainKey) || a.title.localeCompare(b.title),
      );
  }, [interventions, search, domain, provenance, lowestDomainKey]);

  const toggleSet = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, id: string) =>
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const adopt = (id: string, goalId: string) => setAdoptions((prev) => ({ ...prev, [id]: goalId }));
  const goalTitle = (id: string | undefined) => goals.find((g) => g.id === id)?.title ?? null;

  const domainChips = [{ key: "all", label: "All domains" }, ...FLOURISHING_DOMAINS];

  return (
    <div>
      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-line bg-paper px-4 py-3 text-sm text-slate">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
        <p>
          Sample library. Save, mark preferred, and adopt update this screen only and reset on refresh.
          Evidence notes are example content, not independently verified.
        </p>
      </div>

      {lowestDomainKey && lowestDomainLabel && (
        <p className="mb-4 flex items-center gap-2 text-sm text-slate">
          <Sparkles className="h-4 w-4 shrink-0 text-crimson" />
          Practices tagged &ldquo;Targets lowest domain&rdquo; address{" "}
          <span className="font-medium text-navy">{lowestDomainLabel}</span>, your lowest survey domain.
        </p>
      )}

      <div className="mb-5 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search interventions…"
              aria-label="Search interventions"
              className="pl-10"
            />
          </div>
          <NativeSelect
            value={provenance}
            onChange={(e) => setProvenance(e.target.value)}
            aria-label="Filter by source"
            className="sm:w-52"
          >
            <option value="all">All sources</option>
            <option value="rsi_curated">RSI curated</option>
            <option value="educator_created">Educator created</option>
          </NativeSelect>
        </div>
        <div role="group" aria-label="Filter by flourishing domain" className="flex flex-wrap gap-1.5">
          {domainChips.map((d) => {
            const active = domain === d.key;
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={active}
                onClick={() => setDomain(d.key)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2",
                  active
                    ? "border-crimson bg-crimson-soft text-crimson"
                    : "border-line text-slate hover:border-navy/30 hover:bg-navy/5",
                )}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="No interventions match" description="Try clearing the search or a filter." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((it) => (
            <InterventionCard
              key={it.id}
              intervention={it}
              saved={saved.has(it.id)}
              preferred={preferred.has(it.id)}
              adoptedGoalTitle={goalTitle(adoptions[it.id])}
              lowestDomainKey={lowestDomainKey}
              onOpen={setDetail}
              onToggleSave={(id) => toggleSet(setSaved, id)}
            />
          ))}
        </div>
      )}

      <InterventionDetailDialog
        intervention={detail}
        goals={goals}
        lowestDomainKey={lowestDomainKey}
        lowestDomainLabel={lowestDomainLabel}
        adoptedGoalId={detail ? adoptions[detail.id] ?? null : null}
        saved={detail ? saved.has(detail.id) : false}
        preferred={detail ? preferred.has(detail.id) : false}
        onClose={() => setDetail(null)}
        onAdopt={(goalId) => detail && adopt(detail.id, goalId)}
        onToggleSave={() => detail && toggleSet(setSaved, detail.id)}
        onTogglePreferred={() => detail && toggleSet(setPreferred, detail.id)}
      />
    </div>
  );
}

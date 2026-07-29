import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS, humanizeKey, type Intervention } from "@/lib/content/interventions";
import { PROVENANCE_LABELS } from "@/lib/dashboard/interventions";
import { Bookmark, BookmarkCheck, Clock, Star } from "lucide-react";

interface Props {
  intervention: Intervention;
  saved: boolean;
  preferred: boolean;
  adoptedGoalTitle: string | null;
  lowestDomainKey: string | null;
  onOpen: (it: Intervention) => void;
  onToggleSave: (id: string) => void;
}

export function InterventionCard({
  intervention: it,
  saved,
  preferred,
  adoptedGoalTitle,
  lowestDomainKey,
  onOpen,
  onToggleSave,
}: Props) {
  const targetsLowest = lowestDomainKey ? it.flourishingDomains.includes(lowestDomainKey) : false;

  return (
    <div className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-soft">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={it.provenance === "rsi_curated" ? "gold" : "outline"}>
            {PROVENANCE_LABELS[it.provenance]}
          </Badge>
          {preferred && (
            <Badge variant="sage">
              <Star className="h-3 w-3" /> Preferred
            </Badge>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggleSave(it.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove “${it.title}” from saved` : `Save “${it.title}”`}
          className="rounded-full p-1.5 text-slate transition hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
        >
          {saved ? <BookmarkCheck className="h-4 w-4 text-crimson" /> : <Bookmark className="h-4 w-4" />}
        </button>
      </div>

      <h3 className="font-display text-base text-navy">{it.title}</h3>
      <p className="mt-1 line-clamp-3 text-sm text-slate">{it.description}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge variant="muted">{CATEGORY_LABELS[it.category]}</Badge>
        {it.flourishingDomains.slice(0, 2).map((d) => (
          <Badge key={d} variant="outline">
            {humanizeKey(d)}
          </Badge>
        ))}
        {targetsLowest && <Badge variant="crimson">Targets lowest domain</Badge>}
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-slate">
        <Clock className="h-3.5 w-3.5" /> {it.estimatedTime} · {it.gradeLevels}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => onOpen(it)}>
          View &amp; adopt
        </Button>
        {adoptedGoalTitle && <Badge variant="success">Adopted</Badge>}
      </div>
    </div>
  );
}

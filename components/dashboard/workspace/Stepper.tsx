import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

/** Presentational horizontal stepper. `current` is the 0-based active index. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-2">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <span
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                done
                  ? "bg-sage text-white"
                  : active
                    ? "bg-crimson text-white"
                    : "border border-line-strong text-slate",
              )}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={cn("whitespace-nowrap text-sm", active ? "font-medium text-navy" : "text-slate")}>
              {label}
            </span>
            {i < steps.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-line-strong sm:block" aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}

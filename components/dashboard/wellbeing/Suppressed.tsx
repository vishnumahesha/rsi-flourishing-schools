import { cn } from "@/lib/utils";
import { SUPPRESSION_LABEL } from "@/lib/dashboard/wellbeing";

/**
 * Renders an em-dash in place of a suppressed statistic (a figure based on
 * fewer than the response threshold). Carries an accessible name so screen
 * readers announce WHY it is hidden, and a title tooltip for pointer users.
 */
export function Suppressed({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={SUPPRESSION_LABEL}
      title={SUPPRESSION_LABEL}
      className={cn("text-slate", className)}
    >
      —
    </span>
  );
}

"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";

// Error boundary for every route under /dashboard. Sits below
// (dashboard)/layout.tsx so the shell (sidebar, topbar) survives and only the
// content area shows the fallback with a retry. Catches thrown data-loading
// errors (e.g. a dropped connection); the empty-org path degrades to [] and
// does not reach here.
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line bg-paper px-6 py-16 text-center">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-crimson-soft">
        <AlertTriangle className="h-6 w-6 text-crimson" />
      </div>
      <h2 className="font-display text-lg text-navy">Something went wrong</h2>
      <p className="mt-1 max-w-sm text-sm text-slate">
        We couldn&apos;t load this section. This can happen if the connection
        dropped. Try again in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:bg-crimson-strong"
      >
        <RotateCw className="h-4 w-4" />
        Try again
      </button>
    </div>
  );
}

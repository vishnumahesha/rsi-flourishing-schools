import { Skeleton } from "@/components/ui/skeleton";

// Shared loading fallback for every route under /dashboard. Placed below
// (dashboard)/layout.tsx so DashboardShell stays put and only the page
// content shows this skeleton while the server awaits its data.
export default function DashboardLoading() {
  return (
    <div>
      <div className="mb-6 space-y-2.5">
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-64 rounded-2xl lg:col-span-2" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  );
}

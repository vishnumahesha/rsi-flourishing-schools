"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import { ROLE_LABELS } from "@/lib/auth/roles";
import type { AuditEvent } from "@/lib/content/console";
import { Search } from "lucide-react";

export function AuditLogTable({ events }: { events: AuditEvent[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return events;
    return events.filter((e) =>
      `${e.action} ${e.entity} ${e.actorRole} ${e.orgName ?? ""}`.toLowerCase().includes(s),
    );
  }, [events, q]);

  return (
    <div>
      <div className="relative mb-4 max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by action, entity, or org…"
          aria-label="Filter audit events"
          className="pl-10"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Audit events, filterable by action, entity, or organization.</caption>
          <thead>
            <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
              <th scope="col" className="py-2 pr-3">When</th>
              <th scope="col" className="py-2 px-3">Actor role</th>
              <th scope="col" className="py-2 px-3">Action</th>
              <th scope="col" className="py-2 px-3">Entity</th>
              <th scope="col" className="py-2 pl-3">Org</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-sm text-slate">
                  No events match &ldquo;{q}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((e) => (
                <tr key={e.id} className="border-t border-line">
                  <td className="py-2.5 pr-3 text-slate">{formatDate(e.at)}</td>
                  <td className="py-2.5 px-3 text-slate">{ROLE_LABELS[e.actorRole] ?? e.actorRole}</td>
                  <td className="py-2.5 px-3 font-medium text-navy">{e.action}</td>
                  <td className="py-2.5 px-3 text-slate">{e.entity}</td>
                  <td className="py-2.5 pl-3 text-slate">{e.orgName ?? "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

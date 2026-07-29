import { PageHeading, DemoNotice, DashCard } from "@/components/dashboard/primitives";
import { Badge } from "@/components/ui/badge";
import { getKnowledgeBase } from "@/lib/dashboard/console";
import { formatDate } from "@/lib/utils";
import type { KbSourceType } from "@/lib/content/console";
import { Info } from "lucide-react";

const SOURCE: Record<KbSourceType, string> = {
  document: "Document",
  url: "URL",
  video: "Video",
  rsi_internal: "RSI internal",
};

export default async function KnowledgeBasePage() {
  const docs = await getKnowledgeBase();

  return (
    <>
      <PageHeading
        title="Knowledge base"
        description="Sources the AI coach draws on (sample entries)."
      />
      <DemoNotice>Sample knowledge-base entries — illustrative content, not a live corpus.</DemoNotice>

      <DashCard title={`Library (${docs.length})`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                <th scope="col" className="py-2 pr-3">Title</th>
                <th scope="col" className="py-2 px-3">Source</th>
                <th scope="col" className="py-2 px-3">Tags</th>
                <th scope="col" className="py-2 pl-3 text-right">Added</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id} className="border-t border-line">
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-navy">{d.title}</th>
                  <td className="py-2.5 px-3"><Badge variant="muted">{SOURCE[d.sourceType]}</Badge></td>
                  <td className="py-2.5 px-3 text-slate">{d.tags.join(", ")}</td>
                  <td className="py-2.5 pl-3 text-right text-slate">{formatDate(d.addedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashCard>

      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-line bg-paper px-5 py-4 text-sm text-slate">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
        <p>
          <span className="font-semibold text-navy">AI guardrails.</span> The coach refers educators to
          RSI when confidence is low or a question falls outside scope (medical, individual students,
          legal). This panel is illustrative — no live AI or corpus is wired in this sample.
        </p>
      </div>
    </>
  );
}

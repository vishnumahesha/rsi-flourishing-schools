"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Stepper } from "./Stepper";
import { FileCheck2, Info, ShieldAlert, UploadCloud } from "lucide-react";

const STEPS = ["Upload", "Map & review", "Confirm"];
const SAMPLE_FILE = "Sample flourishing results (demo).csv";

// Mock auto-detected column mapping (no real parsing happens).
const MAPPING: { column: string; field: string }[] = [
  { column: "Domain", field: "measure_key" },
  { column: "Type", field: "measure_type" },
  { column: "Breakdown", field: "breakdown_dimension" },
  { column: "Group", field: "breakdown_value" },
  { column: "Score", field: "value" },
  { column: "N", field: "response_count" },
];

export interface PreviewRow {
  measure: string;
  value: number;
  n: number;
}

export function UploadWizard({ preview }: { preview: PreviewRow[] }) {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <DashPanel>
        <div className="grid place-items-center px-6 py-12 text-center">
          <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-sage/20">
            <FileCheck2 className="h-6 w-6 text-sage" />
          </div>
          <h2 className="font-display text-lg text-navy">Sample walkthrough complete</h2>
          <p className="mt-1 max-w-sm text-sm text-slate">
            This was a demonstration only — <strong>no file was uploaded and nothing was saved</strong>.
            In a real workspace this step would ingest and store the results.
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => { setDone(false); setStep(0); setFile(null); }}>
              Run it again
            </Button>
            <Button size="sm" asChild>
              <Link href="/dashboard/admin/workspace">Back to workspace</Link>
            </Button>
          </div>
        </div>
      </DashPanel>
    );
  }

  return (
    <div className="space-y-5">
      <DashPanel>
        <div className="overflow-x-auto border-b border-line px-5 py-4">
          <Stepper steps={STEPS} current={step} />
        </div>

        <div className="p-5">
          {step === 0 && (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-lg border border-gold-soft bg-gold-soft/30 px-4 py-3 text-sm text-navy">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p>Aggregate data only — any column that looks like individual-student data is rejected. No personally identifiable student information.</p>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate">Expected columns</div>
                <pre className="overflow-x-auto rounded-lg border border-line bg-paper px-3 py-2 text-xs text-slate">
measure_type, measure_key, breakdown_dimension, breakdown_value, value, response_count
                </pre>
              </div>
              <div className="grid place-items-center rounded-xl border border-dashed border-line-strong bg-paper px-6 py-10 text-center">
                <UploadCloud className="mb-2 h-8 w-8 text-slate" />
                <p className="text-sm text-slate">Real file upload is disabled in this sample.</p>
                <Button size="sm" variant="outline" className="mt-3" onClick={() => setFile(SAMPLE_FILE)}>
                  Use sample results file
                </Button>
                {file && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-navy">
                    <FileCheck2 className="h-3.5 w-3.5 text-sage" /> {file}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="flex items-center gap-2 text-sm text-slate">
                <Info className="h-4 w-4 shrink-0 text-crimson" /> Columns auto-detected from{" "}
                <span className="font-medium text-navy">{file}</span> (sample mapping).
              </p>
              <div className="overflow-x-auto rounded-lg border border-line">
                <table className="w-full text-sm">
                  <caption className="sr-only">Detected column mapping</caption>
                  <thead>
                    <tr className="border-b border-line text-left text-xs font-semibold uppercase tracking-wide text-slate">
                      <th scope="col" className="px-3 py-2">File column</th>
                      <th scope="col" className="px-3 py-2">Mapped field</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MAPPING.map((m) => (
                      <tr key={m.column} className="border-t border-line">
                        <td className="px-3 py-2 text-navy">{m.column}</td>
                        <td className="px-3 py-2">
                          <Badge variant="outline">{m.field}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate">Preview (first rows)</div>
                <ul className="divide-y divide-line rounded-lg border border-line text-sm">
                  {preview.map((r) => (
                    <li key={r.measure} className="flex items-center justify-between px-3 py-2">
                      <span className="text-navy">{r.measure}</span>
                      <span className="tabular-nums text-slate">{r.value.toFixed(1)}/10 · n={r.n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3 text-sm text-slate">
              <p>Ready to finish the walkthrough. In a real workspace this would commit the rows to the current survey period.</p>
              <ul className="rounded-lg border border-line bg-paper px-4 py-3">
                <li>File: <span className="text-navy">{file}</span></li>
                <li>Rows detected: <span className="text-navy">{preview.length}+ (sample)</span></li>
                <li>Mapping: <span className="text-navy">{MAPPING.length} columns</span></li>
              </ul>
              <p className="text-xs">Nothing is uploaded or saved — this is a sample walkthrough.</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-5 py-4">
          <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button size="sm" onClick={() => setStep((s) => s + 1)} disabled={step === 0 && !file}>
              Continue
            </Button>
          ) : (
            <Button size="sm" onClick={() => setDone(true)}>
              Finish walkthrough
            </Button>
          )}
        </div>
      </DashPanel>
    </div>
  );
}

function DashPanel({ children }: { children: React.ReactNode }) {
  return <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">{children}</div>;
}

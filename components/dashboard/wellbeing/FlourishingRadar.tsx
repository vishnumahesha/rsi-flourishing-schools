import type { DomainScore } from "@/lib/dashboard/wellbeing";

// Hand-rolled SVG radar (no chart dependency) for the school-wide flourishing
// profile. School-wide n is high, so these are never suppressed; the bars
// beside it carry the exact figures and n.
const LEVELS = [2, 4, 6, 8, 10];

export function FlourishingRadar({
  domains,
  size = 320,
}: {
  domains: DomainScore[];
  size?: number;
}) {
  const n = domains.length;
  if (n < 3) return null; // a radar needs at least three axes

  const center = size / 2;
  const R = size / 2 - 54; // leave room for axis labels

  const angleFor = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const point = (frac: number, i: number): [number, number] => {
    const a = angleFor(i);
    return [center + frac * R * Math.cos(a), center + frac * R * Math.sin(a)];
  };
  const asPoints = (frac: (i: number) => number) =>
    domains
      .map((_, i) => point(frac(i), i).map((v) => v.toFixed(1)).join(","))
      .join(" ");

  const clamped = (v: number) => Math.max(0, Math.min(10, v)) / 10;
  const dataPoints = asPoints((i) => clamped(domains[i].value));

  const summary = `Flourishing profile radar. ${domains
    .map((d) => `${d.label}: ${d.suppressed ? "hidden" : d.value.toFixed(1)} out of 10`)
    .join("; ")}.`;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto h-auto w-full max-w-[360px]"
      role="img"
      aria-label={summary}
    >
      {LEVELS.map((lvl) => (
        <polygon
          key={lvl}
          points={asPoints(() => lvl / 10)}
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth={1}
        />
      ))}

      {domains.map((d, i) => {
        const [x, y] = point(1, i);
        return (
          <line
            key={d.key}
            x1={center}
            y1={center}
            x2={x.toFixed(1)}
            y2={y.toFixed(1)}
            stroke="var(--line-strong)"
            strokeWidth={1}
          />
        );
      })}

      <polygon
        points={dataPoints}
        fill="var(--crimson)"
        fillOpacity={0.12}
        stroke="var(--crimson)"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {domains.map((d, i) => {
        const [x, y] = point(clamped(d.value), i);
        return (
          <circle key={d.key} cx={x.toFixed(1)} cy={y.toFixed(1)} r={3} fill="var(--crimson)" />
        );
      })}

      {domains.map((d, i) => {
        const a = angleFor(i);
        const lx = center + (R + 16) * Math.cos(a);
        const ly = center + (R + 16) * Math.sin(a);
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        const anchor = dx > 0.2 ? "start" : dx < -0.2 ? "end" : "middle";
        const baseline = dy > 0.2 ? "hanging" : dy < -0.2 ? "auto" : "middle";
        return (
          <text
            key={d.key}
            x={lx.toFixed(1)}
            y={ly.toFixed(1)}
            textAnchor={anchor}
            dominantBaseline={baseline}
            fontSize={11}
            fill="var(--slate)"
          >
            {d.short}
          </text>
        );
      })}
    </svg>
  );
}

import type { CashFlowSeries } from "../../hooks/useDashboardStats";

interface Pt {
  x: number;
  y: number;
}

/** Catmull-Rom → cubic bézier for a smooth, rounded S-curve through points. */
function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

const W = 720;
const H = 260;
const PAD = { top: 28, right: 64, bottom: 34, left: 8 };

const SERIES = [
  { key: "income", color: "var(--color-primary)", label: "Income" },
  { key: "expense", color: "var(--color-warning)", label: "Expense" },
  { key: "savings", color: "var(--color-chart-neutral)", label: "Savings" },
] as const;

export default function CashFlowChart({ data }: { data: CashFlowSeries }) {
  const all = [...data.income, ...data.expense, ...data.savings];
  const max = Math.max(...all) * 1.15;
  const n = data.income.length;

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const baseY = PAD.top + plotH;

  const toPts = (arr: number[]): Pt[] =>
    arr.map((v, i) => ({
      x: PAD.left + (i / (n - 1)) * plotW,
      y: PAD.top + plotH - (v / max) * plotH,
    }));

  const lines = SERIES.map((s) => {
    const pts = toPts(data[s.key]);
    return { ...s, pts, path: smoothPath(pts), end: pts[pts.length - 1] };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Cash flow overview line chart"
    >
      {/* faint vertical tick pattern along the bottom */}
      {Array.from({ length: 48 }).map((_, i) => {
        const x = PAD.left + (i / 47) * plotW;
        return (
          <line
            key={i}
            x1={x}
            y1={baseY}
            x2={x}
            y2={baseY - (i % 4 === 0 ? 10 : 5)}
            stroke="var(--color-border)"
            strokeWidth="1.5"
          />
        );
      })}
      <line
        x1={PAD.left}
        y1={baseY}
        x2={PAD.left + plotW}
        y2={baseY}
        stroke="var(--color-border)"
        strokeWidth="1.5"
      />

      {/* x-axis labels 0K–500K */}
      {data.xLabels.map((lbl, i) => {
        const x = PAD.left + (i / (data.xLabels.length - 1)) * plotW;
        return (
          <text
            key={lbl}
            x={x}
            y={H - 8}
            textAnchor="middle"
            className="fill-muted"
            fontSize="12"
            fontWeight="500"
          >
            {lbl}
          </text>
        );
      })}

      {/* lines + end dots + value labels */}
      {lines.map((l, idx) => (
        <g key={l.key}>
          <path
            d={l.path}
            fill="none"
            stroke={l.color}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1000}
            style={{
              strokeDasharray: 1000,
              // @ts-expect-error custom property for the keyframe
              "--dash": 1000,
              animation: `drawLine 1.2s ${idx * 0.15}s ease-out both`,
            }}
          />
          <circle cx={l.end.x} cy={l.end.y} r="5" fill={l.color} />
          <circle cx={l.end.x} cy={l.end.y} r="9" fill={l.color} opacity="0.15" />
          <text
            x={l.end.x + 12}
            y={l.end.y + 4}
            fontSize="12"
            fontWeight="700"
            fill={l.color}
          >
            ${data[l.key][n - 1]}K
          </text>
        </g>
      ))}
    </svg>
  );
}

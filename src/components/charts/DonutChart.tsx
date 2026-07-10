import type { ExpenseSlice } from "../../hooks/useDashboardStats";

interface DonutChartProps {
  data: ExpenseSlice[];
  size?: number;
}

const STROKE = 26;
const PAD_X = 52; // horizontal room for percentage callout labels
const PAD_Y = 20;

export default function DonutChart({ data, size = 240 }: DonutChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - STROKE) / 2 - 22; // leave room for callouts
  const C = 2 * Math.PI * r;
  const total = data.reduce((s, d) => s + d.value, 0);

  let cum = 0;
  const slices = data.map((d) => {
    const frac = d.value / total;
    const startFrac = cum;
    const midFrac = cum + frac / 2;
    cum += frac;

    const a = midFrac * 2 * Math.PI; // from top, clockwise
    const sin = Math.sin(a);
    const cos = -Math.cos(a);

    const ringX = cx + (r + STROKE / 2) * sin;
    const ringY = cy + (r + STROKE / 2) * cos;
    const labelR = r + STROKE / 2 + 16;
    const lx = cx + labelR * sin;
    const ly = cy + labelR * cos;
    const onLeft = sin < -0.05;
    const tickX = lx + (onLeft ? -10 : sin > 0.05 ? 10 : 0);

    return {
      ...d,
      frac,
      startFrac,
      pct: Math.round(frac * 100),
      ringX,
      ringY,
      lx,
      ly,
      tickX,
      anchor: onLeft ? "end" : sin > 0.05 ? "start" : "middle",
    };
  });

  return (
    <svg
      viewBox={`${-PAD_X} ${-PAD_Y} ${size + PAD_X * 2} ${size + PAD_Y * 2}`}
      className="w-full max-w-[300px]"
      role="img"
      aria-label="Expense breakdown donut chart"
    >
      <g
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          animation: "donutIn 0.7s ease-out both",
        }}
      >
        {slices.map((s) => (
          <circle
            key={s.label}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={STROKE}
            strokeDasharray={`${s.frac * C} ${C}`}
            strokeDashoffset={-s.startFrac * C}
            strokeLinecap="butt"
          />
        ))}
      </g>

      {/* leader lines + percentage callouts */}
      {slices.map((s) => (
        <g key={`cb-${s.label}`}>
          <line
            x1={s.ringX}
            y1={s.ringY}
            x2={s.lx}
            y2={s.ly}
            stroke={s.color}
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1={s.lx}
            y1={s.ly}
            x2={s.tickX}
            y2={s.ly}
            stroke={s.color}
            strokeWidth="1"
            opacity="0.5"
          />
          <text
            x={s.tickX + (s.anchor === "end" ? -4 : s.anchor === "start" ? 4 : 0)}
            y={s.ly + 4}
            textAnchor={s.anchor}
            fontSize="12"
            fontWeight="700"
            className="fill-text"
          >
            {s.pct}%
          </text>
        </g>
      ))}

      {/* center label */}
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight="500"
        className="fill-muted"
      >
        Total
      </text>
      <text
        x={cx}
        y={cy + 16}
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        className="fill-text"
      >
        100%
      </text>
    </svg>
  );
}

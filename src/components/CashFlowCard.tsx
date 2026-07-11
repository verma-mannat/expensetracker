import CashFlowChart from "./charts/CashFlowChart";
import Dropdown from "./Dropdown";
import { useDashboardStats } from "../hooks/useDashboardStats";

const LEGEND = [
  { label: "Income", color: "var(--color-primary)" },
  { label: "Expense", color: "var(--color-warning)" },
  { label: "Savings", color: "var(--color-chart-neutral)" },
];

export default function CashFlowCard() {
  const { stats } = useDashboardStats();

  return (
    <div className="rounded-card bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-text">Cash Flow Overview</h3>
          <div className="mt-2 flex items-center gap-4">
            {LEGEND.map((l) => (
              <span key={l.label} className="flex items-center gap-1.5 text-xs text-muted">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: l.color }}
                />
                {l.label}
              </span>
            ))}
          </div>
        </div>
        <Dropdown label="Monthly" variant="pill" />
      </div>

      <div className="mt-4">
        <CashFlowChart data={stats.cashflow} />
      </div>
    </div>
  );
}

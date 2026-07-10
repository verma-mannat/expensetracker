import DonutChart from "./charts/DonutChart";
import Dropdown from "./Dropdown";
import { useDashboardStats } from "../hooks/useDashboardStats";

export default function AllExpenses() {
  const { stats } = useDashboardStats();
  const { expenses } = stats;

  return (
    <div className="rounded-card bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text">All Expenses</h3>
        <Dropdown label="Monthly" />
      </div>

      <div className="mt-2 flex items-center gap-5">
        <div className="grid flex-1 place-items-center">
          <DonutChart data={expenses} />
        </div>

        <ul className="space-y-2.5">
          {expenses.map((e) => (
            <li key={e.label} className="flex items-center gap-2 text-sm">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: e.color }}
              />
              <span className="text-muted">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

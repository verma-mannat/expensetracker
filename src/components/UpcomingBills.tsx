import BrandLogo from "./BrandLogo";
import { formatUSDCents } from "../lib/format";
import { useDashboardStats } from "../hooks/useDashboardStats";

export default function UpcomingBills() {
  const { stats } = useDashboardStats();
  const { bills } = stats;

  return (
    <div className="rounded-card bg-card p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text">Upcoming Bills</h3>
        <button
          type="button"
          className="text-sm font-medium text-muted transition-colors hover:text-text"
        >
          Reminders
        </button>
      </div>

      <ul className="mt-4 space-y-1">
        {bills.map((bill) => (
          <li
            key={bill.name}
            className="flex items-center justify-between rounded-inner px-2 py-2.5 transition-colors hover:bg-bg"
          >
            <div className="flex items-center gap-3">
              <BrandLogo brand={bill.brand} size={38} />
              <div className="leading-tight">
                <div className="text-sm font-semibold text-text">{bill.name}</div>
                <div className="text-xs text-muted">{bill.date}</div>
              </div>
            </div>
            <span className="text-sm font-semibold text-text">
              {formatUSDCents(bill.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

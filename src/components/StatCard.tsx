import {
  Wallet,
  PiggyBank,
  ArrowDownLeft,
  ArrowUpRight,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";
import { formatUSD } from "../lib/format";
import type { StatCard as StatCardData } from "../hooks/useDashboardStats";

const ICONS: Record<StatCardData["key"], { icon: LucideIcon; tint: string; fg: string }> = {
  balance: { icon: Wallet, tint: "#EEF2FF", fg: "#6366F1" },
  savings: { icon: PiggyBank, tint: "#ECFDF5", fg: "#22C55E" },
  income: { icon: ArrowDownLeft, tint: "#EFF6FF", fg: "#3B82F6" },
  expenses: { icon: ArrowUpRight, tint: "#FFF7ED", fg: "#F59E0B" },
};

export default function StatCard({ data }: { data: StatCardData }) {
  const { icon: Icon, tint, fg } = ICONS[data.key];
  const positive = data.changePct >= 0;
  const ChangeIcon = positive ? TrendingUp : TrendingDown;

  return (
    <div className="rounded-card bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-start justify-between">
        <div
          className="grid h-11 w-11 place-items-center rounded-inner"
          style={{ backgroundColor: tint }}
        >
          <Icon className="h-5 w-5" style={{ color: fg }} />
        </div>
        <button
          type="button"
          aria-label="Options"
          className="text-muted transition-colors hover:text-text"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-4 text-sm font-medium text-muted">{data.label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-text">
        <AnimatedNumber value={data.amount} format={formatUSD} />
      </p>

      <div className="mt-2 flex items-center gap-1 text-sm">
        <span
          className={[
            "inline-flex items-center gap-0.5 font-semibold",
            positive ? "text-positive" : "text-negative",
          ].join(" ")}
        >
          <ChangeIcon className="h-4 w-4" />
          {positive ? "+" : ""}
          {data.changePct}%
        </span>
        <span className="text-muted">this month</span>
      </div>
    </div>
  );
}

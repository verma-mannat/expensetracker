import { motion } from "motion/react";
import AnimatedNumber from "./AnimatedNumber";
import { formatUSD } from "../lib/format";
import { useDashboardStats } from "../hooks/useDashboardStats";

export default function BudgetOverview() {
  const { stats } = useDashboardStats();
  const { usedPct, spent, total, remaining } = stats.budget;

  return (
    <div className="rounded-card bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text">Budget Overview</h3>
        <span className="rounded-full bg-bg px-3 py-1 text-xs font-semibold text-text">
          {usedPct}% used
        </span>
      </div>

      <p className="mt-5 text-3xl font-bold tracking-tight text-text">
        <AnimatedNumber value={spent} format={formatUSD} />
        <span className="ml-1.5 text-sm font-medium text-muted">spent</span>
      </p>

      {/* slider-style progress bar */}
      <div className="mt-6">
        <div className="relative h-2 rounded-full bg-bg">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${usedPct}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
          <motion.div
            className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-card shadow-card"
            initial={{ left: 0 }}
            animate={{ left: `${usedPct}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs font-medium text-muted">
          <span>{formatUSD(0)}</span>
          <span>{formatUSD(total)}</span>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        Remaining{" "}
        <span className="font-semibold text-text">{formatUSD(remaining)}</span>
      </p>
    </div>
  );
}

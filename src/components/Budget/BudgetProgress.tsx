import React from "react";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface BudgetProgressProps {
  spent: number;
  budget: number;
  formatFn: (val: number) => string;
}

export default function BudgetProgress({ spent, budget, formatFn }: BudgetProgressProps) {
  const pct = budget > 0 ? (spent / budget) * 100 : 0;
  const clampedPct = Math.min(pct, 100);
  const remaining = budget - spent;
  const isExceeded = spent > budget;
  const isHigh = pct >= 80 && pct <= 100;

  // Set colors based on percentage
  let progressColor = "bg-positive"; // Green
  if (isExceeded) progressColor = "bg-negative"; // Red
  else if (isHigh) progressColor = "bg-warning"; // Orange

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md cursor-default"
    >
      <div className="flex flex-col gap-4">
        {/* Header summary text */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-text-h">Overall Budget Performance</h3>
            <p className="text-xs text-muted">A summary of your target budget versus actual month-to-date spending</p>
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold self-start sm:self-center">
            <div>
              <span className="text-muted mr-1">Monthly Budget:</span>
              <span className="text-text-h">{formatFn(budget)}</span>
            </div>
            <div>
              <span className="text-muted mr-1">Spent:</span>
              <span className="text-text-h">{formatFn(spent)}</span>
            </div>
          </div>
        </div>

        {/* Progress bar container */}
        <div className="mt-2">
          <div className="relative h-4 w-full overflow-hidden rounded-full bg-bg">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${clampedPct}%` }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className={`absolute h-full rounded-full ${progressColor}`}
            />
          </div>

          <div className="mt-2 flex items-center justify-between text-xs font-semibold">
            <span className={`flex items-center gap-1.5 ${isExceeded ? "text-negative font-bold" : "text-muted"}`}>
              {Math.round(pct)}% used
            </span>
            <span className={isExceeded ? "text-negative font-bold animate-pulse" : "text-muted"}>
              {remaining < 0
                ? `Exceeded budget by ${formatFn(Math.abs(remaining))}`
                : `${formatFn(remaining)} remaining`}
            </span>
          </div>
        </div>

        {/* Warning messages */}
        {isExceeded ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 rounded-inner bg-negative/10 border border-negative/20 px-4 py-3 text-xs font-bold text-negative"
          >
            <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
            <span>⚠ You have exceeded this month's budget. Reduce variable expenses to restore balance.</span>
          </motion.div>
        ) : isHigh ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 rounded-inner bg-warning/10 border border-warning/20 px-4 py-3 text-xs font-bold text-warning"
          >
            <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
            <span>⚠ Warning: You have utilized over 80% of your budget. Spend with caution.</span>
          </motion.div>
        ) : (
          <div className="flex items-center gap-3 rounded-inner bg-positive/10 border border-positive/20 px-4 py-3 text-xs font-bold text-positive">
            <CheckCircle className="h-4.5 w-4.5 shrink-0" />
            <span>✔ Your financial health is solid. Spending is within healthy budget boundaries.</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

import React from "react";
import { AlertCircle, ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { useTransactions } from "../context/TransactionsContext";
import { CATEGORY_METADATA } from "./TransactionTable";
import { formatUSD } from "../lib/format";

const CATEGORY_BUDGETS = [
  { name: "Food", budget: 500, emoji: "🍔", type: "expense" },
  { name: "Transport", budget: 150, emoji: "🚕", type: "expense" },
  { name: "Rent", budget: 1200, emoji: "🏠", type: "expense" },
  { name: "Entertainment", budget: 150, emoji: "🎮", type: "expense" },
  { name: "Education", budget: 100, emoji: "📚", type: "expense" },
  { name: "Software", budget: 60, emoji: "💻", type: "expense" },
  { name: "Health", budget: 150, emoji: "❤️", type: "expense" },
  { name: "Shopping", budget: 300, emoji: "🛒", type: "expense" },
  { name: "Gifts", budget: 50, emoji: "🎁", type: "expense" },
  { name: "Salary", budget: 0, emoji: "💼", type: "income" }, // Income source
  { name: "Investments", budget: 500, emoji: "📈", type: "expense" },
  { name: "Utilities", budget: 120, emoji: "💡", type: "expense" },
];

export default function CategoryCardGrid() {
  const { transactions } = useTransactions();

  // Compute total spent per category dynamically
  const categorySpent = CATEGORY_BUDGETS.reduce((acc, cat) => {
    acc[cat.name] = 0;
    return acc;
  }, {} as Record<string, number>);

  transactions.forEach((tx) => {
    if (categorySpent[tx.category] !== undefined) {
      // Even if type is check, accumulate based on transaction type
      if (tx.type === "expense" || tx.category === "Salary") {
        categorySpent[tx.category] += tx.amount;
      }
    }
  });

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {CATEGORY_BUDGETS.map((cat) => {
        const spent = categorySpent[cat.name] || 0;
        const meta = CATEGORY_METADATA[cat.name];
        const CategoryIcon = meta?.icon;
        const isIncome = cat.type === "income";

        // Budget calculations
        const budget = cat.budget;
        const remaining = budget - spent;
        const pctUsed = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
        const rawPct = budget > 0 ? (spent / budget) * 100 : 0;
        const isExceeded = !isIncome && budget > 0 && spent > budget;

        return (
          <motion.div
            key={cat.name}
            layout
            whileHover={{ y: -4 }}
            className={`relative flex flex-col justify-between rounded-card p-6 shadow-card transition-all duration-300 border bg-card/45 backdrop-blur-md ${
              isExceeded
                ? "border-negative/30 bg-negative/5"
                : "border-border/40 hover:border-border"
            }`}
          >
            <div>
              {/* Header: Icon & Warning */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`grid h-10 w-10 place-items-center rounded-inner ${meta?.bg || "bg-primary/10"} ${meta?.text || "text-primary"}`}>
                    {CategoryIcon && <CategoryIcon className="h-5 w-5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-h flex items-center gap-1.5">
                      <span>{cat.name}</span>
                      <span>{cat.emoji}</span>
                    </h4>
                    <p className="text-xs font-semibold text-muted uppercase tracking-wide">
                      {isIncome ? "Total Earned" : "Budget Target"}
                    </p>
                  </div>
                </div>

                {isExceeded && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex items-center gap-1 rounded-full bg-negative/10 px-2 py-0.5 text-[10px] font-extrabold text-negative"
                  >
                    <AlertCircle className="h-3 w-3" />
                    EXCEEDED
                  </motion.div>
                )}
                {isIncome && (
                  <span className="flex items-center gap-0.5 rounded-full bg-positive/10 px-2 py-0.5 text-[10px] font-extrabold text-positive">
                    <ArrowDown className="h-3 w-3" />
                    INCOME
                  </span>
                )}
              </div>

              {/* Amount Display */}
              <div className="mt-5">
                <p className="text-2xl font-black text-text-h tracking-tight">
                  {formatUSD(spent)}
                  {!isIncome && (
                    <span className="ml-1 text-xs font-semibold text-muted">
                      / {formatUSD(budget)}
                    </span>
                  )}
                </p>
              </div>

              {/* Progress Bar */}
              {!isIncome && (
                <div className="mt-4">
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-bg">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pctUsed}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={`absolute h-full rounded-full ${
                        isExceeded
                          ? "bg-negative"
                          : pctUsed > 80
                          ? "bg-warning"
                          : "bg-primary"
                      }`}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs font-semibold">
                    <span className={isExceeded ? "text-negative font-bold" : "text-muted"}>
                      {Math.round(rawPct)}% used
                    </span>
                    <span className={remaining < 0 ? "text-negative font-bold" : "text-muted"}>
                      {remaining < 0
                        ? `Over by ${formatUSD(Math.abs(remaining))}`
                        : `${formatUSD(remaining)} left`}
                    </span>
                  </div>
                </div>
              )}

              {isIncome && (
                <div className="mt-4">
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-bg">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute h-full rounded-full bg-positive"
                    />
                  </div>
                  <div className="mt-2 text-xs font-semibold text-muted text-right">
                    Direct cash flow source
                  </div>
                </div>
              )}
            </div>

            {/* Shake / Pulse overlay when budget is exceeded */}
            {isExceeded && (
              <div className="absolute inset-0 rounded-card pointer-events-none ring-1 ring-negative/30 animate-pulse" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

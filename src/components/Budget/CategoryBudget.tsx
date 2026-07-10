import React from "react";
import { AlertCircle, ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import { useTransactions } from "../../context/TransactionsContext";
import { CATEGORY_METADATA } from "../TransactionTable";

const CATEGORIES = [
  { name: "Food", budget: 500, emoji: "🍔", type: "expense" },
  { name: "Transport", budget: 150, emoji: "🚕", type: "expense" },
  { name: "Rent", budget: 1200, emoji: "🏠", type: "expense" },
  { name: "Entertainment", budget: 150, emoji: "🎮", type: "expense" },
  { name: "Education", budget: 100, emoji: "📚", type: "expense" },
  { name: "Software", budget: 60, emoji: "💻", type: "expense" },
  { name: "Health", budget: 150, emoji: "❤️", type: "expense" },
  { name: "Shopping", budget: 300, emoji: "🛒", type: "expense" },
  { name: "Gifts", budget: 50, emoji: "🎁", type: "expense" },
  { name: "Utilities", budget: 120, emoji: "⚡", type: "expense" },
  { name: "Salary", budget: 0, emoji: "💼", type: "income" },
  { name: "Investments", budget: 500, emoji: "📈", type: "expense" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

interface CategoryBudgetProps {
  formatFn: (val: number) => string;
}

export default function CategoryBudget({ formatFn }: CategoryBudgetProps) {
  const { transactions } = useTransactions();

  // Aggregate expenditures
  const spentMap = CATEGORIES.reduce((acc, cat) => {
    acc[cat.name] = 0;
    return acc;
  }, {} as Record<string, number>);

  transactions.forEach((tx) => {
    if (spentMap[tx.category] !== undefined) {
      if (tx.type === "expense" || tx.category === "Salary") {
        spentMap[tx.category] += tx.amount;
      }
    }
  });

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-text-h">Category Budgets</h3>
        <p className="text-xs text-muted">Review limits and allocations across classifications</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {CATEGORIES.map((cat) => {
          const spent = spentMap[cat.name] || 0;
          const budget = cat.budget;
          const remaining = budget - spent;
          const meta = CATEGORY_METADATA[cat.name];
          const CategoryIcon = meta?.icon;
          const isIncome = cat.type === "income";
          const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
          const rawPct = budget > 0 ? (spent / budget) * 100 : 0;
          const isExceeded = !isIncome && budget > 0 && spent > budget;

          return (
            <motion.div
              key={cat.name}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.01 }}
              className={`relative overflow-hidden flex flex-col justify-between rounded-card border bg-card/45 p-6 shadow-card backdrop-blur-md transition-colors duration-300 ${
                isExceeded
                  ? "border-negative/30 bg-negative/5"
                  : "border-border/40 hover:border-border"
              }`}
            >
              <div>
                {/* Icon & Title */}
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
                      <p className="text-[10px] font-bold text-muted uppercase tracking-wider">
                        {isIncome ? "Cash Received" : `Limit: ${formatFn(budget)}`}
                      </p>
                    </div>
                  </div>

                  {isExceeded && (
                    <span className="flex items-center gap-1 rounded-full bg-negative/10 px-2.5 py-0.5 text-[9px] font-extrabold text-negative border border-negative/10 animate-pulse">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Budget Exceeded
                    </span>
                  )}
                  {isIncome && (
                    <span className="flex items-center gap-0.5 rounded-full bg-positive/10 px-2 py-0.5 text-[9px] font-extrabold text-positive">
                      <ArrowDown className="h-3.5 w-3.5" />
                      Income
                    </span>
                  )}
                </div>

                {/* Spent & Budget */}
                <div className="mt-5">
                  <span className="text-2xl font-black text-text-h tracking-tight">
                    {formatFn(spent)}
                  </span>
                  {!isIncome && (
                    <span className="ml-1.5 text-xs font-semibold text-muted">
                      spent
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                {!isIncome && (
                  <div className="mt-4">
                    <div className="relative h-2 w-full overflow-hidden rounded-full bg-bg">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`absolute h-full rounded-full ${
                          isExceeded
                            ? "bg-negative"
                            : pct > 80
                            ? "bg-warning"
                            : "bg-primary"
                        }`}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] font-semibold">
                      <span className={isExceeded ? "text-negative font-bold" : "text-muted"}>
                        {Math.round(rawPct)}% utilized
                      </span>
                      <span className={isExceeded ? "text-negative font-bold" : "text-muted"}>
                        {remaining < 0
                          ? `Over by ${formatFn(Math.abs(remaining))}`
                          : `${formatFn(remaining)} left`}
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
                    <div className="mt-2 text-[11px] font-semibold text-muted text-right">
                      Direct cash flow source
                    </div>
                  </div>
                )}
              </div>

              {/* Pulsing glow ring for exceeded card */}
              {isExceeded && (
                <div className="absolute inset-0 rounded-card pointer-events-none ring-1 ring-negative/20" />
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
export { CATEGORIES };

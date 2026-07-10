import React from "react";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, RefreshCw, Minus } from "lucide-react";
import { formatCurrency } from "../../lib/format";

interface ComparisonCardProps {
  income: number;
  expense: number;
}

export default function ComparisonCard({ income, expense }: ComparisonCardProps) {
  // June values (mock reference month)
  const prevIncome = 6000;
  const prevExpense = 2800;

  const currentSavings = income - expense;
  const prevSavings = prevIncome - prevExpense;

  const diffIncome = income - prevIncome;
  const pctIncome = prevIncome > 0 ? (diffIncome / prevIncome) * 100 : 0;

  const diffExpense = expense - prevExpense;
  const pctExpense = prevExpense > 0 ? (diffExpense / prevExpense) * 100 : 0;

  const diffSavings = currentSavings - prevSavings;
  const pctSavings = prevSavings > 0 ? (diffSavings / prevSavings) * 100 : 0;

  const compData = [
    {
      label: "Income Margin",
      current: income,
      previous: prevIncome,
      diff: diffIncome,
      pct: pctIncome,
      isBetter: diffIncome >= 0, // More income is healthy
      suffix: "inflow growth",
    },
    {
      label: "Expense Margin",
      current: expense,
      previous: prevExpense,
      diff: diffExpense,
      pct: pctExpense,
      isBetter: diffExpense <= 0, // Less expense is healthy
      suffix: "spending contraction",
    },
    {
      label: "Net Savings",
      current: currentSavings,
      previous: prevSavings,
      diff: diffSavings,
      pct: pctSavings,
      isBetter: diffSavings >= 0, // More savings is healthy
      suffix: "capital accumulation",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-text-h">Monthly Performance Comparison</h3>
          <p className="text-xs text-muted">Comparative review: Current Month (July) vs. Previous Month (June)</p>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-muted uppercase">
          <RefreshCw className="h-3 w-3 animate-spin" style={{ animationDuration: "4s" }} />
          <span>June Baseline Sync</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {compData.map((item, idx) => {
          const ArrowIcon = item.diff > 0 ? TrendingUp : item.diff < 0 ? TrendingDown : Minus;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`rounded-card border p-6 shadow-card bg-card/45 backdrop-blur-md flex flex-col justify-between h-[190px] cursor-default transition-all duration-300 ${
                item.isBetter ? "border-emerald-500/20 hover:border-emerald-500/30" : "border-red-500/20 hover:border-red-500/30"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-muted uppercase tracking-wider">
                <span>{item.label}</span>
                <span className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-black tracking-tight ${
                  item.isBetter ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                }`}>
                  <ArrowIcon className="h-3.5 w-3.5" />
                  {item.diff === 0 ? "0%" : `${Math.abs(Math.round(item.pct))}%`}
                </span>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-2xl font-black text-text-h tracking-tight">
                  {formatCurrency(item.current)}
                </p>
                <p className="text-xs text-muted font-medium">
                  Previous: <span className="font-semibold">{formatCurrency(item.previous)}</span>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/20 text-xs font-semibold text-muted flex items-center justify-between">
                <span>Margin Change:</span>
                <span className={item.isBetter ? "text-emerald-500" : "text-red-500"}>
                  {item.diff > 0 ? "+" : ""}
                  {formatCurrency(item.diff)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { ComparisonCard };

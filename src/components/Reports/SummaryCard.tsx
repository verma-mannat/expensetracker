import React from "react";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, PiggyBank, ListFilter, Award, Percent } from "lucide-react";
import { formatCurrency } from "../../lib/format";
import AnimatedNumber from "../AnimatedNumber";

interface SummaryCardProps {
  income: number;
  expense: number;
  savings: number;
  txCount: number;
  topCategory: string;
  utilization: number;
}

export default function SummaryCard({
  income,
  expense,
  savings,
  txCount,
  topCategory,
  utilization,
}: SummaryCardProps) {
  const cards = [
    {
      title: "Monthly Income",
      val: income,
      icon: TrendingUp,
      gradient: "from-emerald-500 to-teal-500",
      trend: "+12.4%",
      desc: "Salary & other inflows",
      isCurrency: true,
    },
    {
      title: "Monthly Expense",
      val: expense,
      icon: TrendingDown,
      gradient: "from-rose-500 to-pink-500",
      trend: "-8.2%",
      desc: "Variable & fixed outflows",
      isCurrency: true,
    },
    {
      title: "Net Savings Balance",
      val: savings,
      icon: PiggyBank,
      gradient: "from-indigo-500 to-violet-500",
      trend: "+24.3%",
      desc: "Surplus cash accumulation",
      isCurrency: true,
    },
    {
      title: "Total Transactions",
      val: txCount,
      icon: ListFilter,
      gradient: "from-blue-500 to-indigo-500",
      trend: "+4 items",
      desc: "Logged entries count",
      isCurrency: false,
      suffix: " logs",
    },
    {
      title: "Highest Spending Category",
      val: topCategory || "N/A",
      icon: Award,
      gradient: "from-amber-500 to-orange-500",
      trend: "Peak outflow",
      desc: "Dining & Rent dominant",
      isString: true,
    },
    {
      title: "Budget Utilization Rate",
      val: utilization,
      icon: Percent,
      gradient: "from-cyan-500 to-blue-500",
      trend: "-3.1% head",
      desc: "Spent vs ₹5,000 target",
      isCurrency: false,
      suffix: "%",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-5 shadow-card backdrop-blur-md flex flex-col justify-between h-[150px] cursor-default text-left"
          >
            {/* Glow light background */}
            <div className={`absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-5 blur-lg bg-gradient-to-br ${card.gradient}`} />

            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider block truncate">
                  {card.title}
                </span>
                <div className="mt-2 text-lg font-black text-text-h tracking-tight truncate">
                  {card.isString ? (
                    <span>{card.val}</span>
                  ) : card.isCurrency ? (
                    <AnimatedNumber value={typeof card.val === "number" ? card.val : 0} format={formatCurrency} />
                  ) : (
                    <>
                      <AnimatedNumber value={typeof card.val === "number" ? card.val : 0} />
                      <span className="text-xs font-semibold text-muted">{card.suffix}</span>
                    </>
                  )}
                </div>
              </div>
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-inner bg-gradient-to-br ${card.gradient} text-white shadow-sm ml-2`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/20 pt-2 text-[10px] font-bold">
              <span className="text-emerald-500 truncate max-w-[70px]">{card.trend}</span>
              <span className="text-muted text-[8px] uppercase tracking-wider truncate max-w-[75px]">
                {card.desc}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
export { SummaryCard };

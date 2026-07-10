import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Award } from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";

interface FinancialScoreProps {
  income: number;
  expense: number;
  budget: number;
}

export default function FinancialScore({ income, expense, budget }: FinancialScoreProps) {
  // Calculations
  const savings = income - expense;
  const savingsRate = income > 0 ? (savings / income) * 100 : 0;
  const budgetUsage = budget > 0 ? (expense / budget) * 100 : 0;
  const expenseRatio = income > 0 ? (expense / income) * 100 : 0;
  
  // Static-dynamic metrics (simulating emergency buffer and stability)
  const incomeStability = 92; 
  const emergencyFundPct = 85; 

  // Grade solver
  let grade = "C";
  let gradeColor = "text-warning";
  if (savingsRate >= 45 && budgetUsage <= 75) {
    grade = "A+";
    gradeColor = "text-positive";
  } else if (savingsRate >= 35 && budgetUsage <= 85) {
    grade = "A";
    gradeColor = "text-positive";
  } else if (savingsRate >= 25 && budgetUsage <= 95) {
    grade = "B+";
    gradeColor = "text-primary";
  } else if (savingsRate >= 15 && budgetUsage <= 100) {
    grade = "B";
    gradeColor = "text-primary";
  } else if (savingsRate >= 0 && budgetUsage <= 110) {
    grade = "C";
    gradeColor = "text-warning";
  } else {
    grade = "D";
    gradeColor = "text-negative";
  }

  // Circular progress math (Radius=60, Circumference = 2 * PI * R = 376.99)
  const scorePct = Math.max(0, Math.min(100, 100 - (budgetUsage - savingsRate) / 2));
  const circ = 2 * Math.PI * 60;
  const strokeOffset = circ - (scorePct / 100) * circ;

  const subMetrics = [
    { label: "Savings Rate", val: Math.round(savingsRate), color: "bg-emerald-500" },
    { label: "Budget Usage", val: Math.round(budgetUsage), color: budgetUsage > 100 ? "bg-red-500" : "bg-primary" },
    { label: "Expense Ratio", val: Math.round(expenseRatio), color: "bg-indigo-500" },
    { label: "Income Stability", val: incomeStability, color: "bg-teal-500" },
    { label: "Emergency Fund Buffer", val: emergencyFundPct, color: "bg-cyan-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
    >
      {/* Grade Gauge Widget (Left Column) */}
      <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-4 border-b md:border-b-0 md:border-r border-border/20">
        <h3 className="text-sm font-bold text-text-h uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Award className="h-4.5 w-4.5 text-primary" />
          Health Rating
        </h3>

        {/* Circle Progress SVG */}
        <div className="relative flex items-center justify-center h-40 w-40">
          <svg className="transform -rotate-90 w-full h-full">
            <circle
              cx="80"
              cy="80"
              r="60"
              className="stroke-bg fill-none"
              strokeWidth="10"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="60"
              className="stroke-primary fill-none"
              strokeWidth="10"
              strokeDasharray={circ}
              initial={{ strokeDashoffset: circ }}
              animate={{ strokeDashoffset: strokeOffset }}
              transition={{ duration: 1, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className={`text-4xl font-black ${gradeColor} tracking-tighter`}>{grade}</span>
            <span className="text-[10px] font-bold text-muted uppercase">Fin Score</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-muted font-semibold">
          <ShieldCheck className="h-4 w-4 text-positive" />
          <span>Calculated from active balances</span>
        </div>
      </div>

      {/* Sub metrics listing (Right Column) */}
      <div className="md:col-span-7 space-y-4">
        <div>
          <h4 className="font-bold text-text-h text-sm">Active Capital Ratios</h4>
          <p className="text-xs text-muted">Core operational performance metrics scoring</p>
        </div>

        <div className="space-y-3.5">
          {subMetrics.map((met) => (
            <div key={met.label} className="space-y-1.5 text-xs font-semibold">
              <div className="flex justify-between items-center text-muted">
                <span>{met.label}</span>
                <span className="text-text-h font-bold">{met.val}%</span>
              </div>
              <div className="relative h-2 w-full rounded-full bg-bg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(met.val, 100)}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`absolute h-full rounded-full ${met.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
export { FinancialScore };

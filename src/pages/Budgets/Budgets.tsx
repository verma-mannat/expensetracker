import React from "react";
import { Wallet, CreditCard, PiggyBank, Activity } from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import BudgetCard from "../../components/Budget/BudgetCard";
import BudgetProgress from "../../components/Budget/BudgetProgress";
import CategoryBudget from "../../components/Budget/CategoryBudget";
import RecommendationCard from "../../components/Budget/RecommendationCard";

export default function Budgets() {
  const { transactions } = useTransactions();

  // Define total budget limit (₹5,000 matches salary and mock transactions well)
  const budgetLimit = 5000;

  // Compute dynamic totals for July 2026
  const spent = transactions
    .filter((tx) => tx.type === "expense" && tx.date.startsWith("2026-07"))
    .reduce((acc, tx) => acc + tx.amount, 0);

  const remaining = budgetLimit - spent;
  const utilization = budgetLimit > 0 ? (spent / budgetLimit) * 100 : 0;

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-h">
          Budget Management
        </h1>
        <p className="mt-1 text-sm text-muted">
          Analyze spending distributions, manage limit parameters, and track surplus.
        </p>
      </div>

      {/* Budget Summary Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <BudgetCard
          title="Monthly Budget"
          value={budgetLimit}
          icon={Wallet}
          gradient="from-blue-500 to-indigo-500"
          comparison="Target spending limit"
          formatFn={formatCurrency}
        />
        <BudgetCard
          title="Total Spent"
          value={spent}
          icon={CreditCard}
          gradient="from-rose-500 to-pink-500"
          comparison="Aggregated July expense"
          formatFn={formatCurrency}
        />
        <BudgetCard
          title="Remaining Budget"
          value={remaining > 0 ? remaining : 0}
          icon={PiggyBank}
          gradient="from-emerald-500 to-teal-500"
          comparison={remaining >= 0 ? "Surplus funds left" : "Deficit shortfall"}
          formatFn={formatCurrency}
        />
        <BudgetCard
          title="Budget Utilization"
          value={utilization}
          icon={Activity}
          gradient="from-purple-500 to-fuchsia-500"
          comparison="Overall threshold used"
          formatFn={(val) => `${Math.round(val)}%`}
        />
      </div>

      {/* Overall Budget Progress */}
      <BudgetProgress spent={spent} budget={budgetLimit} formatFn={formatCurrency} />

      {/* Category Wise Budget */}
      <CategoryBudget formatFn={formatCurrency} />

      {/* Recommendations Card Panel */}
      <RecommendationCard />
    </div>
  );
}

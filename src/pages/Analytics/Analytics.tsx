import React from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  TrendingUp,
  Compass,
  Activity,
} from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import AnalyticsCard from "../../components/Analytics/AnalyticsCard";
import ChartContainer from "../../components/Analytics/ChartContainer";
import InsightCard from "../../components/Analytics/InsightCard";

export default function Analytics() {
  const { transactions } = useTransactions();

  // 1. Calculate top values dynamically from context
  const incomeTransactions = transactions.filter(
    (tx) => tx.type === "income" && tx.date.startsWith("2026-07")
  );
  const expenseTransactions = transactions.filter(
    (tx) => tx.type === "expense" && tx.date.startsWith("2026-07")
  );

  const totalIncome = incomeTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const totalExpense = expenseTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const netSavings = totalIncome - totalExpense;

  // Calculate highest category
  const categorySpent = expenseTransactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {} as Record<string, number>);

  let highestCategoryName = "N/A";
  let highestCategoryAmt = 0;
  Object.keys(categorySpent).forEach((cat) => {
    if (categorySpent[cat] > highestCategoryAmt) {
      highestCategoryAmt = categorySpent[cat];
      highestCategoryName = cat;
    }
  });

  // Calculate average daily spending (July 1st to 10th = 10 days)
  const daysInMonthSoFar = 10;
  const avgDailySpending = totalExpense / daysInMonthSoFar;

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-h">
          Analytics Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted">
          A high-fidelity analysis of incomes, expenditures, and net asset metrics.
        </p>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px] items-start">
        
        {/* Left main charts & metrics column */}
        <div className="space-y-6 min-w-0">
          
          {/* Top summary cards grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnalyticsCard
              title="Monthly Income"
              value={totalIncome}
              icon={ArrowDownLeft}
              trendPct={12.4}
              trendLabel="vs last month"
              formatFn={formatCurrency}
            />
            <AnalyticsCard
              title="Monthly Expense"
              value={totalExpense}
              icon={ArrowUpRight}
              trendPct={-4.2}
              trendLabel="vs last month"
              formatFn={formatCurrency}
            />
            <AnalyticsCard
              title="Savings"
              value={netSavings > 0 ? netSavings : 0}
              icon={PiggyBank}
              trendPct={21.8}
              trendLabel="vs last month"
              formatFn={formatCurrency}
            />
            <AnalyticsCard
              title="Net Cash Flow"
              value={netSavings}
              icon={TrendingUp}
              trendPct={21.8}
              trendLabel="vs last month"
              formatFn={formatCurrency}
            />
            <AnalyticsCard
              title="Top Spending Category"
              value={highestCategoryAmt}
              icon={Compass}
              trendPct={0.0}
              trendLabel="Neutral trend"
              formatFn={formatCurrency}
              isCustomValue={`${highestCategoryName} (${formatCurrency(highestCategoryAmt)})`}
            />
            <AnalyticsCard
              title="Average Daily Spending"
              value={avgDailySpending}
              icon={Activity}
              trendPct={-8.5}
              trendLabel="vs last month"
              formatFn={formatCurrency}
            />
          </div>

          {/* Charts section */}
          <ChartContainer />
        </div>

        {/* Right sidebar insights panel */}
        <div className="xl:sticky xl:top-6 space-y-6">
          <InsightCard />
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { motion } from "motion/react";
import {
  ShieldAlert,
  Wallet,
  PiggyBank,
  TrendingDown,
  TrendingUp,
  Percent,
  Plus,
  Zap,
  TrendingUp as IconTrending,
  Calendar,
  CreditCard,
  ShoppingBag,
  Heart,
  SlidersHorizontal,
  Award,
} from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import { FinancialScore } from "../../components/AIInsights/FinancialScore";
import { InsightCard } from "../../components/AIInsights/InsightCard";
import { ComparisonCard } from "../../components/AIInsights/ComparisonCard";
import { SavingOpportunity } from "../../components/AIInsights/SavingOpportunity";
import { PredictionCard } from "../../components/AIInsights/PredictionCard";
import AnimatedNumber from "../../components/AnimatedNumber";

export default function AIInsights() {
  const { transactions, openAddModal } = useTransactions();

  // If no transactions exist, show premium Empty State fallback
  if (transactions.length === 0) {
    return (
      <div className="mx-auto max-w-[1440px] py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-card border border-border/40 bg-card/45 p-12 shadow-card backdrop-blur-md flex flex-col items-center justify-center text-center max-w-md mx-auto"
        >
          <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-6 animate-pulse">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-black text-text-h">No financial data available yet</h2>
          <p className="mt-2 text-xs text-muted leading-relaxed">
            We need transaction records to evaluate your health rating, category trends, saving opportunities, and cash flow projections.
          </p>
          <button
            onClick={() => openAddModal("expense")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-card hover:opacity-90 active:scale-98 transition-all"
            type="button"
          >
            <Plus className="h-4.5 w-4.5" />
            Add Your First Transaction
          </button>
        </motion.div>
      </div>
    );
  }

  // Calculate dynamic stats
  const incomeTransactions = transactions.filter(
    (tx) => tx.type === "income" && tx.date.startsWith("2026-07")
  );
  const expenseTransactions = transactions.filter(
    (tx) => tx.type === "expense" && tx.date.startsWith("2026-07")
  );

  const totalIncome = incomeTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const totalExpense = expenseTransactions.reduce((sum, tx) => sum + tx.amount, 0);
  const totalBudgetLimit = 5000;
  const netSavings = totalIncome - totalExpense;

  const savingsRate = totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;
  const budgetUtilization = totalBudgetLimit > 0 ? (totalExpense / totalBudgetLimit) * 100 : 0;
  const expenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;

  // Rating Solver
  let ratingPct = 78;
  if (savingsRate >= 45 && budgetUtilization <= 75) ratingPct = 96;
  else if (savingsRate >= 35 && budgetUtilization <= 85) ratingPct = 88;
  else if (savingsRate >= 25 && budgetUtilization <= 95) ratingPct = 82;
  else if (savingsRate >= 15 && budgetUtilization <= 100) ratingPct = 76;
  else if (savingsRate >= 0 && budgetUtilization <= 110) ratingPct = 64;
  else ratingPct = 48;

  // --- Spending Patterns Details ---
  // A. Highest Spending Day
  const daySums = expenseTransactions.reduce((acc, t) => {
    acc[t.date] = (acc[t.date] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  let maxDay = "N/A";
  let maxDayAmt = 0;
  Object.keys(daySums).forEach((d) => {
    if (daySums[d] > maxDayAmt) {
      maxDayAmt = daySums[d];
      maxDay = d;
    }
  });

  // B. Lowest Spending Day
  let minDay = "N/A";
  let minDayAmt = Infinity;
  Object.keys(daySums).forEach((d) => {
    if (daySums[d] < minDayAmt && daySums[d] > 0) {
      minDayAmt = daySums[d];
      minDay = d;
    }
  });
  if (minDayAmt === Infinity) minDayAmt = 0;

  // C. Most Frequent Category
  const catCounts = expenseTransactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  let freqCategory = "N/A";
  let maxCatCount = 0;
  Object.keys(catCounts).forEach((c) => {
    if (catCounts[c] > maxCatCount) {
      maxCatCount = catCounts[c];
      freqCategory = c;
    }
  });

  // D. Largest Transaction
  let largestTx: typeof transactions[0] | null = null;
  if (expenseTransactions.length > 0) {
    largestTx = expenseTransactions.reduce((max, t) => (t.amount > max.amount ? t : max), expenseTransactions[0]);
  }

  // E. Averages
  const avgDaily = totalExpense / 10;
  const avgWeekly = totalExpense / 1.4;

  // F. Top Merchant
  const merchantSums = expenseTransactions.reduce((acc, t) => {
    acc[t.merchant] = (acc[t.merchant] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  let topMerchant = "N/A";
  let maxMerchantAmt = 0;
  Object.keys(merchantSums).forEach((m) => {
    if (merchantSums[m] > maxMerchantAmt) {
      maxMerchantAmt = merchantSums[m];
      topMerchant = m;
    }
  });

  // G. Favorite Payment Method
  const methodCounts = expenseTransactions.reduce((acc, t) => {
    acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  let favPayment = "N/A";
  let maxMethodCount = 0;
  Object.keys(methodCounts).forEach((m) => {
    if (methodCounts[m] > maxMethodCount) {
      maxMethodCount = methodCounts[m];
      favPayment = m;
    }
  });

  const patterns = [
    { label: "Highest Spending Day", val: maxDay !== "N/A" ? `${maxDay} (${formatCurrency(maxDayAmt)})` : "N/A", icon: Calendar, color: "text-rose-500" },
    { label: "Lowest Spending Day", val: minDay !== "N/A" ? `${minDay} (${formatCurrency(minDayAmt)})` : "N/A", icon: Calendar, color: "text-emerald-500" },
    { label: "Most Frequent Category", val: freqCategory !== "N/A" ? `${freqCategory} (${maxCatCount} times)` : "N/A", icon: ShoppingBag, color: "text-primary" },
    { label: "Largest Transaction", val: largestTx ? `${largestTx.merchant} (${formatCurrency(largestTx.amount)})` : "N/A", icon: IconTrending, color: "text-rose-500" },
    { label: "Average Daily Spending", val: formatCurrency(avgDaily), icon: Zap, color: "text-amber-500" },
    { label: "Average Weekly Spending", val: formatCurrency(avgWeekly), icon: SlidersHorizontal, color: "text-indigo-500" },
    { label: "Average Monthly Spending", val: formatCurrency(totalExpense), icon: Wallet, color: "text-purple-500" },
    { label: "Highest Income Month", val: "July 2026", icon: TrendingUp, color: "text-emerald-500" },
    { label: "Largest Merchant", val: topMerchant !== "N/A" ? `${topMerchant} (${formatCurrency(maxMerchantAmt)})` : "N/A", icon: ShoppingBag, color: "text-primary" },
    { label: "Favorite Payment Method", val: favPayment, icon: CreditCard, color: "text-cyan-500" },
  ];

  const topSummaryCards = [
    { title: "Financial Health", val: ratingPct, icon: Award, suffix: "/100", trend: "+2.4%", desc: "Overall scoring", isPct: false },
    { title: "Monthly Savings", val: netSavings, icon: PiggyBank, suffix: "", trend: "+21.8%", desc: "Surplus cash accumulation", isPct: true },
    { title: "Budget Score", val: 100 - budgetUtilization > 0 ? 100 - budgetUtilization : 0, icon: Wallet, suffix: "/100", trend: "+5.1%", desc: "Constraint adherence", isPct: false },
    { title: "Spending Trend", val: 9, icon: TrendingDown, suffix: "%", trend: "-9.2%", desc: "Outflow contraction rate", isPct: false, isNegTrend: true },
    { title: "Savings Trend", val: 32, icon: TrendingUp, suffix: "%", trend: "+32.4%", desc: "Inflow speed acceleration", isPct: false },
    { title: "Expense Ratio", val: expenseRatio, icon: Percent, suffix: "%", trend: "-4.2%", desc: "Outflows divided by earnings", isPct: false, isNegTrend: true },
  ];

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-h">
          AI Financial Assistant
        </h1>
        <p className="mt-1 text-sm text-muted">
          Intelligent automated audits and predictions of your income flows and target budget utilization.
        </p>
      </div>

      {/* Top summary cards grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {topSummaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-5 shadow-card backdrop-blur-md flex flex-col justify-between h-[150px] cursor-default"
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider block truncate">
                    {card.title}
                  </span>
                  <p className="mt-2 text-xl font-black text-text-h tracking-tight">
                    {card.isPct ? (
                      <AnimatedNumber value={card.val} format={formatCurrency} />
                    ) : (
                      <>
                        <AnimatedNumber value={card.val} />
                        {card.suffix}
                      </>
                    )}
                  </p>
                </div>
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-inner bg-primary/10 text-primary border border-primary/15">
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-border/20 pt-2 text-[10px] font-bold">
                <span className={card.isNegTrend ? "text-emerald-500" : "text-emerald-500"}>
                  {card.trend}
                </span>
                <span className="text-muted text-[8px] uppercase tracking-wider truncate max-w-[70px]">
                  {card.desc}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Health Score Gauge circular */}
      <FinancialScore income={totalIncome} expense={totalExpense} budget={totalBudgetLimit} />

      {/* Smart Insight recommendations cards */}
      <InsightCard />

      {/* Spending Patterns Detail widgets */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-text-h">Spending Patterns Analysis</h3>
          <p className="text-xs text-muted">Core operational audit figures evaluating payment models and merchants</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {patterns.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                whileHover={{ y: -3 }}
                className="rounded-card border border-border/40 bg-card/45 p-5 shadow-card backdrop-blur-md flex flex-col justify-between h-[120px] cursor-default"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider truncate max-w-[120px]">
                    {item.label}
                  </span>
                  <Icon className={`h-4.5 w-4.5 ${item.color}`} />
                </div>
                <p className="text-sm font-extrabold text-text-h tracking-tight leading-tight mt-4 truncate" title={item.val}>
                  {item.val}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Monthly Comparison */}
      <ComparisonCard income={totalIncome} expense={totalExpense} />

      {/* Saving Opportunities */}
      <SavingOpportunity />

      {/* Goal Prediction */}
      <PredictionCard savings={netSavings} />
    </div>
  );
}
export { AIInsights };

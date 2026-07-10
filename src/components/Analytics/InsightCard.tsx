import React from "react";
import {
  Calendar,
  DollarSign,
  TrendingDown,
  CreditCard,
  TrendingUp,
  Activity,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useTransactions, Transaction } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import { motion } from "motion/react";

interface InsightItem {
  icon: any;
  label: string;
  value: string;
  desc: string;
  gradient: string;
}

export default function InsightCard() {
  const { transactions } = useTransactions();

  // 1. Calculate values dynamically
  const expenses = transactions.filter((t) => t.type === "expense");
  const incomes = transactions.filter((t) => t.type === "income");

  // A. Biggest Purchase
  let biggestPurchase: Transaction | null = null;
  if (expenses.length > 0) {
    biggestPurchase = expenses.reduce((max, t) => (t.amount > max.amount ? t : max), expenses[0]);
  }

  // B. Largest Income
  let largestIncome: Transaction | null = null;
  if (incomes.length > 0) {
    largestIncome = incomes.reduce((max, t) => (t.amount > max.amount ? t : max), incomes[0]);
  }

  // C. Average Transaction
  const totalExpenseAmt = expenses.reduce((sum, t) => sum + t.amount, 0);
  const avgTransaction = expenses.length > 0 ? totalExpenseAmt / expenses.length : 0;

  // D. Saving Percentage
  const totalIncomeAmt = incomes.reduce((sum, t) => sum + t.amount, 0);
  const savingsPct = totalIncomeAmt > 0 ? ((totalIncomeAmt - totalExpenseAmt) / totalIncomeAmt) * 100 : 0;

  // E. Most Used Payment Method
  const methodCounts = expenses.reduce((acc, t) => {
    acc[t.paymentMethod] = (acc[t.paymentMethod] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  let mostUsedMethod = "N/A";
  let maxMethodCount = 0;
  Object.keys(methodCounts).forEach((m) => {
    if (methodCounts[m] > maxMethodCount) {
      maxMethodCount = methodCounts[m];
      mostUsedMethod = m;
    }
  });

  // F. Highest / Lowest Category
  const catSums = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  
  let highestCategory = "N/A";
  let highestCatAmt = 0;
  let lowestCategory = "N/A";
  let lowestCatAmt = Infinity;

  Object.keys(catSums).forEach((cat) => {
    if (catSums[cat] > highestCatAmt) {
      highestCatAmt = catSums[cat];
      highestCategory = cat;
    }
    if (catSums[cat] < lowestCatAmt) {
      lowestCatAmt = catSums[cat];
      lowestCategory = cat;
    }
  });
  if (lowestCatAmt === Infinity) lowestCategory = "N/A";

  // G. Highest Spending Day
  const daySums = expenses.reduce((acc, t) => {
    acc[t.date] = (acc[t.date] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);
  let highestSpendingDay = "N/A";
  let highestDayAmt = 0;
  Object.keys(daySums).forEach((d) => {
    if (daySums[d] > highestDayAmt) {
      highestDayAmt = daySums[d];
      highestSpendingDay = d;
    }
  });

  // Format date helper (e.g. 2026-07-08 -> July 8)
  const formatDateLabel = (dateStr: string) => {
    if (dateStr === "N/A") return "N/A";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", weekday: "long" });
    } catch {
      return dateStr;
    }
  };

  const insights: InsightItem[] = [
    {
      icon: DollarSign,
      label: "Biggest Purchase",
      value: biggestPurchase ? formatCurrency(biggestPurchase.amount) : "N/A",
      desc: biggestPurchase ? `${biggestPurchase.merchant} - ${biggestPurchase.title}` : "No expenses logged",
      gradient: "from-red-500 to-rose-600",
    },
    {
      icon: TrendingUp,
      label: "Largest Income",
      value: largestIncome ? formatCurrency(largestIncome.amount) : "N/A",
      desc: largestIncome ? `${largestIncome.merchant} - ${largestIncome.title}` : "No income logged",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      icon: Activity,
      label: "Average Transaction",
      value: formatCurrency(avgTransaction),
      desc: "Average spent size per individual transaction",
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      icon: Calendar,
      label: "Highest Spending Day",
      value: highestSpendingDay !== "N/A" ? formatCurrency(highestDayAmt) : "N/A",
      desc: formatDateLabel(highestSpendingDay),
      gradient: "from-orange-500 to-amber-600",
    },
    {
      icon: CreditCard,
      label: "Preferred Payment",
      value: mostUsedMethod,
      desc: `Used in ${maxMethodCount} expense payments this cycle`,
      gradient: "from-purple-500 to-fuchsia-600",
    },
    {
      icon: TrendingDown,
      label: "Highest Spending Category",
      value: highestCategory,
      desc: `Total outflow: ${formatCurrency(highestCatAmt)}`,
      gradient: "from-rose-500 to-pink-600",
    },
    {
      icon: ShieldUpIcon, // inline helper
      label: "Lowest Spending Category",
      value: lowestCategory,
      desc: `Total outflow: ${formatCurrency(lowestCatAmt === Infinity ? 0 : lowestCatAmt)}`,
      gradient: "from-teal-500 to-emerald-600",
    },
    {
      icon: Sparkles,
      label: "Saving Ratio",
      value: `${Math.max(Math.round(savingsPct), 0)}%`,
      desc: "Percentage of income saved this month",
      gradient: "from-cyan-500 to-blue-600",
    },
  ];

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-text-h">Smart Financial Insights</h3>
        </div>
        <p className="text-xs text-muted mb-6 leading-relaxed">
          Stripe-grade transaction analysis generated in real-time from your spending behaviors.
        </p>

        {/* Scrollable list */}
        <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
          {insights.map((ins, idx) => {
            const Icon = ins.icon;
            return (
              <motion.div
                key={ins.label}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between rounded-inner border border-border/20 bg-bg/30 p-3.5 hover:bg-bg/50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-inner bg-gradient-to-br ${ins.gradient} text-white shadow-sm`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="leading-tight min-w-0">
                    <p className="text-xs text-muted font-semibold truncate">{ins.label}</p>
                    <p className="text-[11px] text-text-h font-medium mt-0.5 truncate">{ins.desc}</p>
                  </div>
                </div>
                <div className="text-right ml-2 shrink-0">
                  <p className="font-bold text-text-h text-sm tracking-tight">{ins.value}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border/20 flex items-center justify-between text-xs font-bold text-primary cursor-pointer hover:underline">
        <span>Export Insights Sheet</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </div>
  );
}

// Simple shielding upward indicator icon
function ShieldUpIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className={props.className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
    </svg>
  );
}

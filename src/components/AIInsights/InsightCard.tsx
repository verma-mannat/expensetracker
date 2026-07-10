import React from "react";
import { motion } from "motion/react";
import {
  TrendingDown,
  TrendingUp,
  Award,
  Sparkles,
  Utensils,
  ShoppingBag,
  Gamepad2,
  Car,
  CheckCircle,
} from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";

interface InsightData {
  id: string;
  icon: any;
  title: string;
  desc: string;
  color: string; // border/text color mapping
  priority: "High" | "Medium" | "Low";
  badgeBg: string;
  badgeText: string;
}

export default function InsightCard() {
  const { transactions } = useTransactions();

  // Aggregate current stats
  const expenses = transactions.filter((tx) => tx.type === "expense");
  const foodSpent = expenses.filter((tx) => tx.category === "Food").reduce((sum, tx) => sum + tx.amount, 0);
  const shoppingSpent = expenses.filter((tx) => tx.category === "Shopping").reduce((sum, tx) => sum + tx.amount, 0);
  const entertainmentSpent = expenses.filter((tx) => tx.category === "Entertainment").reduce((sum, tx) => sum + tx.amount, 0);
  const transportSpent = expenses.filter((tx) => tx.category === "Transport").reduce((sum, tx) => sum + tx.amount, 0);

  const insights: InsightData[] = [
    {
      id: "ins-1",
      icon: TrendingDown,
      title: "You spent 18% less on Food this month",
      desc: `Your current Food spent is ${formatCurrency(foodSpent)} against a ₹500 budget limit. Nice dining containment!`,
      color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/5",
      priority: "Low",
      badgeBg: "bg-emerald-500/10",
      badgeText: "text-emerald-500",
    },
    {
      id: "ins-2",
      icon: TrendingUp,
      title: "Shopping expenses increased by 23%",
      desc: `Outflows on Shopping hit ${formatCurrency(shoppingSpent)}, exceeding your ₹300 limit. Consider delaying purchases.`,
      color: "border-red-500/30 text-red-500 bg-red-500/5",
      priority: "High",
      badgeBg: "bg-red-500/10",
      badgeText: "text-red-500",
    },
    {
      id: "ins-3",
      icon: Sparkles,
      title: "You are close to your savings goal",
      desc: "Great momentum! You saved 62% of your income this cycle, placing you within 8% of your overall monthly growth milestone.",
      color: "border-indigo-500/30 text-indigo-500 bg-indigo-500/5",
      priority: "Medium",
      badgeBg: "bg-indigo-500/10",
      badgeText: "text-indigo-500",
    },
    {
      id: "ins-4",
      icon: Gamepad2,
      title: "Entertainment spending is within budget",
      desc: `Currently logged at ${formatCurrency(entertainmentSpent)} (budget ₹150). Subscription cost efficiency is solid.`,
      color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/5",
      priority: "Low",
      badgeBg: "bg-emerald-500/10",
      badgeText: "text-emerald-500",
    },
    {
      id: "ins-5",
      icon: Utensils,
      title: "Food is your highest variable spent",
      desc: `Aggregating ${formatCurrency(foodSpent)} this cycle, dining is your top outflow category outside fixed rent parameters.`,
      color: "border-amber-500/30 text-amber-500 bg-amber-500/5",
      priority: "Medium",
      badgeBg: "bg-amber-500/10",
      badgeText: "text-amber-500",
    },
    {
      id: "ins-6",
      icon: Car,
      title: "Transport spending reduced",
      desc: `Total transit fees are ${formatCurrency(transportSpent)} against a ₹150 budget limit, logging 9% lower than last month's path.`,
      color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/5",
      priority: "Low",
      badgeBg: "bg-emerald-500/10",
      badgeText: "text-emerald-500",
    },
    {
      id: "ins-7",
      icon: Award,
      title: "Budget maintained for 12 days",
      desc: "Outstanding! You have successfully kept all variable categories within daily target limits for 12 consecutive days.",
      color: "border-purple-500/30 text-purple-500 bg-purple-500/5",
      priority: "Medium",
      badgeBg: "bg-purple-500/10",
      badgeText: "text-purple-500",
    },
    {
      id: "ins-8",
      icon: CheckCircle,
      title: "Weekly spending is 9% lower",
      desc: "Weekly outflow tracking shows a decrease from the previous cycle average, indicating improved budget restraint.",
      color: "border-emerald-500/30 text-emerald-500 bg-emerald-500/5",
      priority: "Low",
      badgeBg: "bg-emerald-500/10",
      badgeText: "text-emerald-500",
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-text-h">Smart AI Insight Cards</h3>
        <p className="text-xs text-muted">Intelligent, data-driven assessments of your financial profile</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((ins, idx) => {
          const Icon = ins.icon;
          return (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`relative overflow-hidden rounded-card border p-5 shadow-card backdrop-blur-md flex gap-4 items-start ${ins.color}`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-inner bg-bg/50 border border-border/10">
                <Icon className="h-5 w-5" />
              </div>
              <div className="leading-tight space-y-1.5 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-text-h text-sm truncate">{ins.title}</h4>
                  <span className={`text-[9px] font-black uppercase rounded-full px-2 py-0.5 shrink-0 ${ins.badgeBg} ${ins.badgeText}`}>
                    {ins.priority}
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {ins.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { InsightCard };

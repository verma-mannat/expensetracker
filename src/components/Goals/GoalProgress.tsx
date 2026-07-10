import React from "react";
import { motion } from "motion/react";
import { Target, Trophy, Award, PiggyBank, Heart, Percent } from "lucide-react";
import { useGoals } from "../../context/GoalsContext";
import { formatCurrency } from "../../lib/format";
import AnimatedNumber from "../AnimatedNumber";

export default function GoalProgress() {
  const { goals } = useGoals();

  const totalGoals = goals.length;
  const completedGoals = goals.filter((g) => g.savedAmount >= g.targetAmount).length;
  const activeGoals = totalGoals - completedGoals;
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalSaved = goals.reduce((sum, g) => sum + g.savedAmount, 0);
  const remainingAmount = totalTarget - totalSaved;
  const overallPct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  const topCards = [
    {
      title: "Total Goals",
      value: totalGoals,
      icon: Target,
      gradient: "from-blue-500 to-indigo-500",
      desc: "Financial targets defined",
      format: (val: number) => val.toString(),
    },
    {
      title: "Active Goals",
      value: activeGoals,
      icon: Award,
      gradient: "from-purple-500 to-fuchsia-500",
      desc: "In progress contributions",
      format: (val: number) => val.toString(),
    },
    {
      title: "Completed Goals",
      value: completedGoals,
      icon: Trophy,
      gradient: "from-emerald-500 to-teal-500",
      desc: "Target milestones achieved",
      format: (val: number) => val.toString(),
    },
    {
      title: "Total Saved",
      value: totalSaved,
      icon: PiggyBank,
      gradient: "from-indigo-500 to-violet-500",
      desc: "Accumulated cash buffer",
      format: formatCurrency,
    },
    {
      title: "Remaining Target",
      value: remainingAmount > 0 ? remainingAmount : 0,
      icon: Heart,
      gradient: "from-rose-500 to-pink-500",
      desc: "Deficit capital required",
      format: formatCurrency,
    },
    {
      title: "Goal Completion Ratio",
      value: overallPct,
      icon: Percent,
      gradient: "from-cyan-500 to-blue-500",
      desc: "Overall progress completed",
      format: (val: number) => `${Math.round(val)}%`,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {topCards.map((card, idx) => {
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
            {/* Glow light background */}
            <div className={`absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-5 blur-lg bg-gradient-to-br ${card.gradient}`} />

            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-muted uppercase tracking-wider block truncate">
                  {card.title}
                </span>
                <p className="mt-2 text-xl font-black text-text-h tracking-tight">
                  <AnimatedNumber value={card.value} format={card.format} />
                </p>
              </div>
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-inner bg-gradient-to-br ${card.gradient} text-white shadow-sm`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/20 pt-2 text-[10px] font-bold text-muted">
              <span className="truncate">{card.desc}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
export { GoalProgress };

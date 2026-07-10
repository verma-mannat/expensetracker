import React from "react";
import { motion } from "motion/react";
import { Flame, Star, CalendarRange, Sparkles } from "lucide-react";
import AnimatedNumber from "../AnimatedNumber";

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
  noSpendDays: number;
  monthlyStreak: number;
}

export default function StreakCard({
  currentStreak,
  longestStreak,
  noSpendDays,
  monthlyStreak,
}: StreakCardProps) {
  const stats = [
    { label: "Active Log Streak", val: currentStreak, icon: Flame, color: "text-orange-500 bg-orange-500/10 border-orange-500/15", suffix: " days" },
    { label: "Longest Logging Streak", val: longestStreak, icon: Star, color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/15", suffix: " days" },
    { label: "No Spend Days", val: noSpendDays, icon: CalendarRange, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/15", suffix: " days" },
    { label: "Monthly Logging Ratio", val: monthlyStreak, icon: Sparkles, color: "text-primary bg-primary/10 border-primary/15", suffix: "%" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
            className="rounded-card border border-border/40 bg-card/45 p-5 shadow-card backdrop-blur-md flex flex-col justify-between h-[130px] cursor-default text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">
                {item.label}
              </span>
              <div className={`grid h-7 w-7 place-items-center rounded-inner ${item.color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-4 leading-tight">
              <p className="text-2xl font-black text-text-h tracking-tight">
                <AnimatedNumber value={item.val} />
                <span className="text-xs font-semibold text-muted">{item.suffix}</span>
              </p>
              <span className="text-[8px] font-bold text-muted uppercase tracking-wider block mt-1">
                Streak Multiplier Active
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
export { StreakCard };

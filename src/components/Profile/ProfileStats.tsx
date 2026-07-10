import React from "react";
import { motion } from "motion/react";
import { TrendingDown, TrendingUp, PiggyBank, Target, Trophy, ListFilter, ShieldCheck } from "lucide-react";
import { formatCurrency } from "../../lib/format";
import AnimatedNumber from "../AnimatedNumber";

interface ProfileStatsProps {
  income: number;
  expense: number;
  savings: number;
  goalsCount: number;
  achievementsCount: number;
  txCount: number;
  successRate: number;
}

export default function ProfileStats({
  income,
  expense,
  savings,
  goalsCount,
  achievementsCount,
  txCount,
  successRate,
}: ProfileStatsProps) {
  const cards = [
    { title: "Total Income", val: income, icon: TrendingUp, color: "text-emerald-500 bg-emerald-500/10", isCurrency: true },
    { title: "Total Expense", val: expense, icon: TrendingDown, color: "text-rose-500 bg-rose-500/10", isCurrency: true },
    { title: "Total Savings", val: savings, icon: PiggyBank, color: "text-primary bg-primary/10", isCurrency: true },
    { title: "Goals Completed", val: goalsCount, icon: Target, color: "text-fuchsia-500 bg-fuchsia-500/10" },
    { title: "Achievements unlocked", val: achievementsCount, icon: Trophy, color: "text-amber-500 bg-amber-500/10" },
    { title: "Transactions logged", val: txCount, icon: ListFilter, color: "text-indigo-500 bg-indigo-500/10" },
    { title: "Budget Success Rate", val: successRate, icon: ShieldCheck, color: "text-cyan-500 bg-cyan-500/10", suffix: "%" },
  ];

  return (
    <div className="space-y-4 text-left">
      <div>
        <h3 className="text-lg font-bold text-text-h">Personal Financial Statistics</h3>
        <p className="text-xs text-muted font-medium">Historical audit overview logs and accomplishments</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="rounded-card border border-border/40 bg-card/45 p-4 shadow-card backdrop-blur-md flex flex-col justify-between h-[125px] cursor-default"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-muted uppercase tracking-wider block truncate max-w-[100px]" title={card.title}>
                  {card.title}
                </span>
                <div className={`grid h-6 w-6 place-items-center rounded-inner ${card.color}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="mt-4 leading-tight">
                <p className="text-lg font-black text-text-h tracking-tight">
                  {card.isCurrency ? (
                    <AnimatedNumber value={card.val} format={formatCurrency} />
                  ) : (
                    <>
                      <AnimatedNumber value={card.val} />
                      {card.suffix}
                    </>
                  )}
                </p>
                <span className="text-[8px] font-bold text-muted uppercase tracking-wider block mt-0.5">
                  Audited record
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { ProfileStats };

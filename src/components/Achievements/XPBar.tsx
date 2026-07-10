import React from "react";
import { motion } from "motion/react";
import { Sparkles, Trophy } from "lucide-react";

interface XPBarProps {
  currentXP: number;
  level: number;
  levelTitle: string;
  xpNeeded: number;
}

export default function XPBar({ currentXP, level, levelTitle, xpNeeded }: XPBarProps) {
  const pct = Math.min((currentXP / xpNeeded) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Level Details */}
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 border border-primary/20 text-primary">
            <Trophy className="h-6 w-6" />
          </div>
          <div className="leading-tight text-left">
            <h4 className="font-extrabold text-text-h text-base">Level {level} - {levelTitle}</h4>
            <p className="text-xs text-muted font-medium">Continue logging daily transactions to unlock Level {level + 1}</p>
          </div>
        </div>

        {/* XP stats display */}
        <div className="text-left sm:text-right leading-tight">
          <div className="text-sm font-black text-text-h flex items-center sm:justify-end gap-1">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <span>{currentXP} / {xpNeeded} XP</span>
          </div>
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Pacing: +150 XP Today</span>
        </div>
      </div>

      {/* Progress Bar indicator */}
      <div className="space-y-1.5 font-semibold text-xs text-muted">
        <div className="flex justify-between">
          <span>Level Progress</span>
          <span className="text-text-h">{Math.round(pct)}% Completed</span>
        </div>
        <div className="relative h-3 w-full rounded-full bg-bg overflow-hidden border border-border/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute h-full rounded-full bg-gradient-to-r from-primary to-violet-500 shadow-sm"
          />
        </div>
      </div>
    </motion.div>
  );
}
export { XPBar };

import React from "react";
import { motion } from "motion/react";
import AnimatedNumber from "../AnimatedNumber";
import type { LucideIcon } from "lucide-react";

interface BudgetCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  gradient: string;
  comparison: string;
  formatFn: (val: number) => string;
}

export default function BudgetCard({
  title,
  value,
  icon: Icon,
  gradient,
  comparison,
  formatFn,
}: BudgetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[160px] cursor-default"
    >
      {/* Background soft glow accent */}
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 blur-xl ${gradient.split(" ")[1] || "bg-primary"}`} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-muted uppercase tracking-wider">{title}</p>
          <p className="mt-2 text-3xl font-black text-text-h tracking-tight">
            <AnimatedNumber value={value} format={formatFn} />
          </p>
        </div>
        <div className={`grid h-11 w-11 place-items-center rounded-inner bg-gradient-to-br ${gradient} text-white shadow-md`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/20">
        <p className="text-xs font-semibold text-muted flex items-center gap-1">
          {comparison}
        </p>
      </div>
    </motion.div>
  );
}

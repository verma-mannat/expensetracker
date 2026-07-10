import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";
import AnimatedNumber from "../AnimatedNumber";

interface AnalyticsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trendPct: number;
  trendLabel: string;
  formatFn: (val: number) => string;
  isCustomValue?: string; // e.g. for text like "Shopping"
}

export default function AnalyticsCard({
  title,
  value,
  icon: Icon,
  trendPct,
  trendLabel,
  formatFn,
  isCustomValue,
}: AnalyticsCardProps) {
  const isPositive = trendPct >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[150px] cursor-default"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">{title}</span>
          <p className="mt-2 text-2xl font-black text-text-h tracking-tight">
            {isCustomValue ? (
              isCustomValue
            ) : (
              <AnimatedNumber value={value} format={formatFn} />
            )}
          </p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-inner bg-primary-bg text-primary border border-primary-border">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/20 pt-3 text-xs font-semibold">
        <span
          className={`inline-flex items-center gap-0.5 ${
            isPositive ? "text-positive" : "text-negative"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {Math.abs(trendPct)}%
        </span>
        <span className="text-muted text-[10px] uppercase font-bold">{trendLabel}</span>
      </div>
    </motion.div>
  );
}

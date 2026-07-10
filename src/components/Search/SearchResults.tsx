import React from "react";
import { ListFilter, ArrowDownLeft, ArrowUpRight, Coins } from "lucide-react";
import { motion } from "motion/react";

interface SearchResultsProps {
  count: number;
  totalAmount: number;
  incomeAmount: number;
  expenseAmount: number;
  formatFn: (val: number) => string;
}

export default function SearchResults({
  count,
  totalAmount,
  incomeAmount,
  expenseAmount,
  formatFn,
}: SearchResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-inner border border-border/20 bg-bg/20 shadow-sm"
    >
      {/* Count */}
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-inner bg-primary/10 text-primary border border-primary/15 shrink-0">
          <ListFilter className="h-4 w-4" />
        </div>
        <div className="leading-none min-w-0">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Results found</span>
          <span className="font-extrabold text-text-h text-sm tracking-tight">{count} items</span>
        </div>
      </div>

      {/* Net Balance */}
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-inner bg-cyan-500/10 text-cyan-500 border border-cyan-500/15 shrink-0">
          <Coins className="h-4 w-4" />
        </div>
        <div className="leading-none min-w-0">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Net Balance</span>
          <span className={`font-extrabold text-sm tracking-tight ${totalAmount >= 0 ? "text-positive" : "text-text-h"}`}>
            {totalAmount >= 0 ? "+" : ""}
            {formatFn(totalAmount)}
          </span>
        </div>
      </div>

      {/* Matching Income */}
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-inner bg-emerald-500/10 text-emerald-500 border border-emerald-500/15 shrink-0">
          <ArrowDownLeft className="h-4 w-4" />
        </div>
        <div className="leading-none min-w-0">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Total Income</span>
          <span className="font-extrabold text-positive text-sm tracking-tight">{formatFn(incomeAmount)}</span>
        </div>
      </div>

      {/* Matching Expense */}
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-inner bg-rose-500/10 text-rose-500 border border-rose-500/15 shrink-0">
          <ArrowUpRight className="h-4 w-4" />
        </div>
        <div className="leading-none min-w-0">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Total Expense</span>
          <span className="font-extrabold text-text-h text-sm tracking-tight">-{formatFn(expenseAmount)}</span>
        </div>
      </div>
    </motion.div>
  );
}
export { SearchResults };

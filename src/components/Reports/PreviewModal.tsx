import React from "react";
import { X, Sparkles, Receipt, FileDown, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatCurrency } from "../../lib/format";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportName: string;
  reportType: string;
  stats: {
    income: number;
    expense: number;
    savings: number;
    txCount: number;
    topCategory: string;
    utilization: number;
  };
  onDownload: () => void;
}

export default function PreviewModal({
  isOpen,
  onClose,
  reportName,
  reportType,
  stats,
  onDownload,
}: PreviewModalProps) {
  if (!isOpen) return null;

  const currentDate = new Date().toISOString().split("T")[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Card content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-2xl z-10 overflow-hidden rounded-card border border-border/40 bg-card/90 p-6 shadow-2xl backdrop-blur-xl md:p-8 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-4">
            <h3 className="text-xl font-bold text-text-h flex items-center gap-1.5">
              <Sparkles className="h-5 w-5 text-primary" />
              Report Layout Preview
            </h3>
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Visual Report layout container */}
          <div className="mt-6 border border-border/40 rounded-inner bg-bg/50 p-6 space-y-6 text-left text-xs font-semibold text-text max-h-[420px] overflow-y-auto select-none shadow-inner">
            
            {/* Logo and Date Row */}
            <div className="flex items-center justify-between border-b border-border/20 pb-4">
              <div className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-black text-white">
                  FW
                </div>
                <div className="leading-tight">
                  <div className="font-extrabold text-sm text-text-h">FINWISE CAPITAL</div>
                  <div className="text-[9px] text-muted uppercase">Premium Wealth Audit</div>
                </div>
              </div>

              <div className="text-right leading-tight text-muted">
                <div>Document Date: <span className="font-bold text-text-h">{currentDate}</span></div>
                <div>Status: <span className="text-emerald-500 font-extrabold">VERIFIED AUDIT</span></div>
              </div>
            </div>

            {/* Title Section */}
            <div className="space-y-1">
              <h4 className="text-base font-black text-text-h uppercase tracking-tight">{reportName}</h4>
              <p className="text-[10px] text-muted">Comprehensive evaluation of incomes, variable categories, and budget constraints.</p>
            </div>

            {/* Metrics stats row */}
            <div className="grid grid-cols-3 gap-4 border-y border-border/20 py-4">
              <div className="space-y-1">
                <span className="text-[9px] text-muted uppercase block">Audited Income</span>
                <span className="text-sm font-extrabold text-emerald-500">{formatCurrency(stats.income)}</span>
              </div>
              <div className="space-y-1 border-l border-border/20 pl-4">
                <span className="text-[9px] text-muted uppercase block">Audited Expenses</span>
                <span className="text-sm font-extrabold text-text-h">{formatCurrency(stats.expense)}</span>
              </div>
              <div className="space-y-1 border-l border-border/20 pl-4">
                <span className="text-[9px] text-muted uppercase block">Net Savings Rate</span>
                <span className="text-sm font-extrabold text-primary">{formatCurrency(stats.savings)}</span>
              </div>
            </div>

            {/* Category summary table */}
            <div className="space-y-3">
              <span className="text-[10px] text-muted uppercase block">Category metrics summary</span>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border/20 text-muted uppercase text-[9px]">
                    <th className="pb-1.5">Indicator Parameter</th>
                    <th className="pb-1.5 text-right">Value Stat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/10 text-xs">
                  <tr className="text-muted">
                    <td className="py-2">Highest Outflow Category</td>
                    <td className="py-2 text-right text-text-h font-bold">{stats.topCategory}</td>
                  </tr>
                  <tr className="text-muted">
                    <td className="py-2">Constraint Budget Utilization</td>
                    <td className="py-2 text-right text-text-h font-bold">{Math.round(stats.utilization)}%</td>
                  </tr>
                  <tr className="text-muted">
                    <td className="py-2">Transactions Log Count</td>
                    <td className="py-2 text-right text-text-h font-bold">{stats.txCount} logs</td>
                  </tr>
                  <tr className="text-muted">
                    <td className="py-2">Capital Buffer headrooms</td>
                    <td className="py-2 text-right text-emerald-500 font-bold">Stable (+12%)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Charts Placeholder frame */}
            <div className="border border-dashed border-border/60 rounded-inner p-4 flex flex-col items-center justify-center text-center py-8 bg-bg/25">
              <Receipt className="h-7 w-7 text-muted mb-2" />
              <span className="text-[10px] font-bold text-muted uppercase">Line Graph: Income vs Expenses growth curves</span>
              <span className="text-[8px] text-muted/60 mt-0.5">Placeholder frame representing visual Chart.js render inside PDF outputs</span>
            </div>

            {/* Footnote */}
            <div className="flex items-center gap-1.5 text-[9px] text-muted pt-2 justify-center border-t border-border/20">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Consolidated automatically by FinWise core state vaults. Page 1 of 1.</span>
            </div>

          </div>

          {/* Action triggers */}
          <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
            <button
              onClick={onClose}
              className="rounded-inner border border-border px-5 py-2 text-sm font-semibold text-text hover:bg-black/5"
              type="button"
            >
              Close Preview
            </button>
            <button
              onClick={onDownload}
              className="rounded-inner bg-primary px-6 py-2 text-sm font-semibold text-white hover:opacity-90 active:scale-98 flex items-center gap-1.5 cursor-pointer"
              type="button"
            >
              <FileDown className="h-4 w-4" />
              Download Report PDF
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
export { PreviewModal };

import React from "react";
import { SlidersHorizontal, RefreshCw, FileSpreadsheet, FileDown, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORY_METADATA } from "../TransactionTable";
import { FilterState } from "./AdvancedSearchModal";

interface FilterPanelProps {
  isOpen: boolean;
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, val: any) => void;
  onReset: () => void;
  onExportCSV: () => void;
  onExportPDF: () => void;
  onClose: () => void; // for mobile drawer close button
}

const YEARS = ["2026", "2025", "2024"];
const MONTHS = [
  { id: "all", label: "All Months" },
  { id: "01", label: "January" },
  { id: "02", label: "February" },
  { id: "03", label: "March" },
  { id: "04", label: "April" },
  { id: "05", label: "May" },
  { id: "06", label: "June" },
  { id: "07", label: "July" },
  { id: "08", label: "August" },
  { id: "09", label: "September" },
  { id: "10", label: "October" },
  { id: "11", label: "November" },
  { id: "12", label: "December" },
];
const METHODS = ["Credit Card", "Debit Card", "Apple Pay", "PayPal", "Bank Transfer"];
const STATUSES = ["Completed", "Pending", "Failed"];

export default function FilterPanel({
  isOpen,
  filters,
  onFilterChange,
  onReset,
  onExportCSV,
  onExportPDF,
  onClose,
}: FilterPanelProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      {/* Desktop Panel Container / Mobile Drawer Base */}
      <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6">
        {/* Header Action row */}
        <div className="flex items-center justify-between border-b border-border/20 pb-3">
          <div className="flex items-center gap-2 text-text-h font-bold text-sm">
            <SlidersHorizontal className="h-4.5 w-4.5 text-primary" />
            <span>Advanced Filters</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-muted hover:text-text cursor-pointer bg-transparent border-none"
              type="button"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
            <button
              onClick={onClose}
              className="md:hidden text-muted hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Inputs Layout grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Year & Month Selection */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Period Year</label>
              <select
                value={filters.year}
                onChange={(e) => onFilterChange("year", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Years</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Period Month</label>
              <select
                value={filters.month}
                onChange={(e) => onFilterChange("month", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
              >
                {MONTHS.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Category & Type Selection */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Category Classification</label>
              <select
                value={filters.category}
                onChange={(e) => onFilterChange("category", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Categories</option>
                {Object.keys(CATEGORY_METADATA).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_METADATA[cat].emoji} {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Transaction Type</label>
              <div className="flex rounded-inner bg-bg/50 p-1 border border-border/30 gap-1 h-9">
                {(["all", "income", "expense"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => onFilterChange("type", t)}
                    className={`flex-1 rounded-inner text-[10px] font-bold capitalize transition-all duration-200 ${
                      filters.type === t ? "bg-primary text-white" : "text-muted hover:text-text"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Amount range Thresholds */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Min Amount ($)</label>
              <input
                type="number"
                value={filters.minAmount}
                onChange={(e) => onFilterChange("minAmount", e.target.value)}
                placeholder="0.00"
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50 h-9"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Max Amount ($)</label>
              <input
                type="number"
                value={filters.maxAmount}
                onChange={(e) => onFilterChange("maxAmount", e.target.value)}
                placeholder="No limit"
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50 h-9"
              />
            </div>
          </div>

          {/* Payment Method & Status Selection */}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Payment Method</label>
              <select
                value={filters.paymentMethod}
                onChange={(e) => onFilterChange("paymentMethod", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Methods</option>
                {METHODS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Clearing Status</label>
              <select
                value={filters.status}
                onChange={(e) => onFilterChange("status", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Statuses</option>
                {STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Date Ranges & Sorting & Exports Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-border/20">
          {/* Start Date */}
          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Start Date Range</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFilterChange("startDate", e.target.value)}
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50 h-9"
            />
          </div>
          
          {/* End Date */}
          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">End Date Range</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFilterChange("endDate", e.target.value)}
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50 h-9"
            />
          </div>

          {/* Sort Settings */}
          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Sort Sequence</label>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange("sortBy", e.target.value as any)}
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>

          {/* Merchant search */}
          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1.5">Merchant Matching</label>
            <input
              type="text"
              value={filters.merchant}
              onChange={(e) => onFilterChange("merchant", e.target.value)}
              placeholder="e.g. Netflix"
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-xs text-text-h focus:outline-none focus:border-primary/50 h-9"
            />
          </div>
        </div>

        {/* Data Export actions footer */}
        <div className="flex justify-end gap-3 pt-4 border-t border-border/20">
          <button
            onClick={onExportCSV}
            className="flex items-center gap-2 rounded-inner border border-border px-4 py-2 text-xs font-semibold text-text hover:bg-black/5 hover:text-text cursor-pointer transition-colors"
            type="button"
          >
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV
          </button>
          <button
            onClick={onExportPDF}
            className="flex items-center gap-2 rounded-inner bg-primary px-4 py-2 text-xs font-semibold text-white hover:opacity-90 active:scale-98 cursor-pointer transition-opacity"
            type="button"
          >
            <FileDown className="h-4 w-4" />
            Export PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
}
export { FilterPanel };

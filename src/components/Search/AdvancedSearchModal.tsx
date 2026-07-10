import React, { useState, useEffect } from "react";
import { X, Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CATEGORY_METADATA } from "../TransactionTable";

export interface FilterState {
  searchQuery: string;
  type: "all" | "income" | "expense";
  category: string;
  month: string;
  year: string;
  paymentMethod: string;
  minAmount: string;
  maxAmount: string;
  startDate: string;
  endDate: string;
  status: string;
  merchant: string;
  sortBy: "newest" | "oldest" | "highest" | "lowest" | "alphabetical";
}

interface AdvancedSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (updatedFilters: FilterState) => void;
}

const METHODS = ["Credit Card", "Debit Card", "Apple Pay", "PayPal", "Bank Transfer"];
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

export default function AdvancedSearchModal({
  isOpen,
  onClose,
  filters,
  onApply,
}: AdvancedSearchModalProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>({ ...filters });

  // Sync state when open
  useEffect(() => {
    if (isOpen) {
      setLocalFilters({ ...filters });
    }
  }, [isOpen, filters]);

  if (!isOpen) return null;

  const handleChange = (key: keyof FilterState, val: any) => {
    setLocalFilters((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(localFilters);
    onClose();
  };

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

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-lg z-10 overflow-hidden rounded-card border border-border/40 bg-card/75 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-4">
            <h3 className="text-xl font-bold text-text-h flex items-center gap-1.5">
              <Sparkles className="h-5 w-5 text-primary" />
              Advanced Combination Query
            </h3>
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Category Select */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={localFilters.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50"
              >
                <option value="all">All Categories</option>
                {Object.keys(CATEGORY_METADATA).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_METADATA[cat].emoji} {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Grid Fields */}
            <div className="grid grid-cols-2 gap-4">
              {/* Type */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Flow Type
                </label>
                <select
                  value={localFilters.type}
                  onChange={(e) => handleChange("type", e.target.value as any)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
                >
                  <option value="all">All Flow</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              {/* Month */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Month
                </label>
                <select
                  value={localFilters.month}
                  onChange={(e) => handleChange("month", e.target.value)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
                >
                  {MONTHS.map((m) => (
                    <option key={m.id} value={m.id}>{m.label}</option>
                  ))}
                </select>
              </div>

              {/* Min Amount */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Min Amount ($)
                </label>
                <input
                  type="number"
                  value={localFilters.minAmount}
                  onChange={(e) => handleChange("minAmount", e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
                />
              </div>

              {/* Max Amount */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Max Amount ($)
                </label>
                <input
                  type="number"
                  value={localFilters.maxAmount}
                  onChange={(e) => handleChange("maxAmount", e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Payment Channel
              </label>
              <select
                value={localFilters.paymentMethod}
                onChange={(e) => handleChange("paymentMethod", e.target.value)}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
              >
                <option value="all">All Payment Channels</option>
                {METHODS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="rounded-inner border border-border px-5 py-2 text-sm font-semibold text-text hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-inner bg-primary px-6 py-2 text-sm font-semibold text-white hover:opacity-90 active:scale-98 flex items-center gap-1.5"
              >
                <Search className="h-4 w-4" />
                Run Query
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

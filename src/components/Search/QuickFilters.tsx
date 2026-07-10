import React from "react";
import { motion } from "motion/react";

interface QuickFiltersProps {
  activeFilter: string;
  onFilterChange: (filterName: string) => void;
}

const QUICK_FILTERS = [
  { id: "all", label: "All Items" },
  { id: "today", label: "Today's Spends" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
  { id: "salary", label: "Salary Inflows" },
  { id: "bills", label: "Bills & Utilities" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "Food", label: "Food 🍔" },
  { id: "Shopping", label: "Shopping 🛒" },
  { id: "Transport", label: "Transport 🚕" },
  { id: "Health", label: "Health ❤️" },
];

export default function QuickFilters({ activeFilter, onFilterChange }: QuickFiltersProps) {
  return (
    <div className="flex items-center overflow-x-auto pb-1 gap-2 scrollbar-none select-none">
      {QUICK_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <motion.button
            key={filter.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onFilterChange(filter.id)}
            type="button"
            className={`rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? "bg-primary text-white shadow-sm"
                : "bg-card border border-border/60 text-muted hover:text-text hover:bg-bg"
            }`}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
}
export { QuickFilters };

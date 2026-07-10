import React from "react";
import { Search, X, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  recentSearches: string[];
  onRecentSearchClick: (val: string) => void;
  onClear: () => void;
}

export default function SearchBar({
  value,
  onChange,
  recentSearches,
  onRecentSearchClick,
  onClear,
}: SearchBarProps) {
  return (
    <div className="space-y-2">
      {/* Search Input Bar */}
      <div className="relative w-full">
        <Search className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by merchant, title, category, note or payment method..."
          className="w-full rounded-inner border border-border/60 bg-bg/50 py-3 pl-11 pr-10 text-sm text-text-h focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={onClear}
              type="button"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 hover:bg-black/5 text-muted transition-colors"
              title="Clear search"
            >
              <X className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Recent Searches List */}
      {recentSearches.length > 0 && !value && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-2 text-xs"
        >
          <span className="text-muted font-bold flex items-center gap-1 uppercase tracking-wider text-[10px]">
            <Clock className="h-3.5 w-3.5" />
            Recent:
          </span>
          {recentSearches.map((term, index) => (
            <button
              key={`${term}-${index}`}
              onClick={() => onRecentSearchClick(term)}
              type="button"
              className="rounded-full bg-bg border border-border/60 hover:border-primary/40 hover:bg-primary-bg hover:text-primary px-3 py-1 font-semibold text-text transition-all cursor-pointer"
            >
              {term}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
export { SearchBar };

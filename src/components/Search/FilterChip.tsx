import React from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";

interface FilterChipProps {
  label: string;
  onClear: () => void;
}

export default function FilterChip({ label, onClear }: FilterChipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary"
    >
      <span>{label}</span>
      <button
        onClick={onClear}
        type="button"
        className="rounded-full p-0.5 hover:bg-primary/20 text-primary transition-colors focus:outline-none"
        title="Remove filter"
      >
        <X className="h-3 w-3" />
      </button>
    </motion.div>
  );
}
export { FilterChip };

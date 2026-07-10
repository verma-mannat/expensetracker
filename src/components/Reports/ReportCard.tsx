import React from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  CalendarRange,
  PieChart,
  Activity,
  Wallet,
  PiggyBank,
  Receipt,
  Sparkles,
  Eye,
  FileDown,
  RefreshCw,
} from "lucide-react";

export interface ReportTemplate {
  id: string;
  name: string;
  desc: string;
  icon: any;
  color: string;
  type: string;
}

const TEMPLATES: ReportTemplate[] = [
  { id: "t-1", name: "Monthly Report", desc: "Detailed summary of all incomes, expenses, category spending and budgets.", icon: CalendarDays, color: "from-blue-500 to-indigo-500", type: "Monthly" },
  { id: "t-2", name: "Yearly Report", desc: "Long-term annual consolidation of savings rates, top categories and growth.", icon: CalendarRange, color: "from-purple-500 to-fuchsia-500", type: "Yearly" },
  { id: "t-3", name: "Weekly Report", desc: "Short-term pacing rates, daily outflows, and recurring bills checks.", icon: Sparkles, color: "from-amber-500 to-orange-500", type: "Weekly" },
  { id: "t-4", name: "Category Report", desc: "Breakdown of the 12 spending categories relative to budget thresholds.", icon: PieChart, color: "from-pink-500 to-rose-500", type: "Category" },
  { id: "t-5", name: "Cash Flow Report", desc: "Detailed timeline mapping inflow vs outflow speed and net balances.", icon: Activity, color: "from-emerald-500 to-teal-500", type: "Cash Flow" },
  { id: "t-6", name: "Budget Report", desc: "Analysis of category utilization rates, targets, and over-budget warnings.", icon: Wallet, color: "from-cyan-500 to-blue-500", type: "Budget" },
  { id: "t-7", name: "Savings Report", desc: "Pacing metrics, interest reserves, and goals milestones predictions.", icon: PiggyBank, color: "from-indigo-500 to-violet-500", type: "Savings" },
  { id: "t-8", name: "Tax Summary Report", desc: "Calculated tax bracket indicators, itemized bills, and deductibles.", icon: Receipt, color: "from-rose-500 to-red-500", type: "Tax" },
];

interface ReportCardProps {
  onGenerate: (template: ReportTemplate) => void;
  onPreview: (template: ReportTemplate) => void;
  generatingId: string | null;
}

export default function ReportCard({ onGenerate, onPreview, generatingId }: ReportCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
      {TEMPLATES.map((item, idx) => {
        const Icon = item.icon;
        const isGenerating = generatingId === item.id;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[230px] cursor-default group"
          >
            {/* Glow light background */}
            <div className={`absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-5 blur-lg bg-gradient-to-br ${item.color}`} />

            <div>
              {/* Icon & Title Row */}
              <div className="flex items-center gap-3">
                <div className={`grid h-9 w-9 place-items-center rounded-inner bg-gradient-to-br ${item.color} text-white shadow-sm shrink-0`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h4 className="font-extrabold text-text-h text-sm truncate pr-2 group-hover:text-primary transition-colors">
                  {item.name}
                </h4>
              </div>

              {/* Description */}
              <p className="mt-3 text-xs text-muted leading-relaxed min-h-[50px]">
                {item.desc}
              </p>
            </div>

            {/* Buttons rows */}
            <div className="mt-4 flex gap-2 border-t border-border/10 pt-4">
              {/* Generate Report */}
              <button
                disabled={isGenerating}
                onClick={() => onGenerate(item)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-inner bg-primary px-3 py-2 text-xs font-bold text-white shadow-card hover:opacity-90 active:scale-98 disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
                type="button"
              >
                {isGenerating ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{isGenerating ? "Compiling..." : "Generate"}</span>
              </button>

              {/* Preview */}
              <button
                onClick={() => onPreview(item)}
                className="inline-flex items-center justify-center gap-1.5 rounded-inner bg-bg/50 border border-border/60 hover:bg-black/5 text-muted hover:text-text px-3 py-2 text-xs font-semibold cursor-pointer transition-colors"
                title="Preview layout"
                type="button"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
export { TEMPLATES };

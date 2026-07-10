import React from "react";
import { motion } from "motion/react";
import { FileSpreadsheet, Wallet, Target, LayoutGrid, FileText, BarChart2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ExportCard() {
  const exports = [
    { label: "Export Transactions", icon: FileSpreadsheet, color: "text-emerald-500 bg-emerald-500/10", type: "CSV" },
    { label: "Export Budget Limits", icon: Wallet, color: "text-primary bg-primary/10", type: "CSV" },
    { label: "Export Savings Goals", icon: Target, color: "text-fuchsia-500 bg-fuchsia-500/10", type: "CSV" },
    { label: "Export Dashboard View", icon: LayoutGrid, color: "text-cyan-500 bg-cyan-500/10", type: "PDF" },
    { label: "Export Audit Reports", icon: FileText, color: "text-rose-500 bg-rose-500/10", type: "PDF" },
    { label: "Export Analytics Data", icon: BarChart2, color: "text-amber-500 bg-amber-500/10", type: "JSON" },
  ];

  const handleExportClick = (label: string, type: string) => {
    toast.loading(`Preparing ${type} export data structure...`, { id: "exp-action" });
    setTimeout(() => {
      toast.success(`${label} downloaded as ${type} successfully!`, { id: "exp-action" });
    }, 1200);
  };

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4 text-left">
      <div>
        <h4 className="text-xs font-bold text-muted uppercase tracking-wider border-b border-border/20 pb-3 mb-4">
          Quick Export options
        </h4>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {exports.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              whileHover={{ y: -3 }}
              onClick={() => handleExportClick(item.label, item.type)}
              className="rounded-inner border border-border/40 p-4 flex flex-col justify-between items-start text-left h-[120px] cursor-pointer bg-bg/20 hover:bg-bg/40 transition-colors w-full"
              type="button"
            >
              <div className={`grid h-7 w-7 place-items-center rounded-full shrink-0 ${item.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="leading-tight mt-3">
                <div className="font-extrabold text-xs text-text-h truncate w-full" title={item.label}>
                  {item.label}
                </div>
                <span className="text-[9px] font-bold text-muted uppercase mt-1 block">
                  Download {item.type}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
export { ExportCard };

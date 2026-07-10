import React from "react";
import { motion } from "motion/react";
import { Eye, FileDown, FileText, CheckCircle2 } from "lucide-react";
import { toast } from "react-hot-toast";

export interface PDFTemplate {
  id: string;
  name: string;
  desc: string;
  type: string;
}

const TEMPLATES: PDFTemplate[] = [
  { id: "pdf-1", name: "Dashboard Summary", desc: "Short overview of active account balances, expenses metrics and summary cards.", type: "Dashboard" },
  { id: "pdf-2", name: "Monthly Report", desc: "Detailed breakdown of the current cycle outflow trends and categoric checks.", type: "Monthly" },
  { id: "pdf-3", name: "Yearly Report", desc: "Annual savings speeds forecast, compound gains projections and growth lists.", type: "Yearly" },
  { id: "pdf-4", name: "Category Report", desc: "Budget targets comparison checks mapping variable categories headroom.", type: "Category" },
  { id: "pdf-5", name: "Financial Summary", desc: "High-level review audits comparing incomes, expenses and goals limits.", type: "Summary" },
];

interface PDFExporterProps {
  onPreview: (template: PDFTemplate) => void;
  onDownload: (template: PDFTemplate) => void;
}

export default function PDFExporter({ onPreview, onDownload }: PDFExporterProps) {
  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h uppercase tracking-wider border-b border-border/20 pb-3 mb-4">
          PDF Export Center
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            whileHover={{ y: -4 }}
            className="rounded-inner border border-border/40 bg-bg/30 p-5 flex flex-col justify-between h-[165px] group cursor-default"
          >
            <div>
              <div className="flex items-start gap-2.5">
                <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="leading-tight space-y-1 min-w-0">
                  <h5 className="font-extrabold text-text-h text-sm truncate pr-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h5>
                  <p className="text-[11px] text-muted leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2 border-t border-border/10 pt-3">
              {/* Preview Button */}
              <button
                onClick={() => onPreview(item)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-inner bg-bg/50 border border-border/60 hover:bg-black/5 text-muted hover:text-text px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
                type="button"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>

              {/* Download Button */}
              <button
                onClick={() => onDownload(item)}
                className="inline-flex items-center justify-center gap-1.5 rounded-inner bg-primary px-4 py-1.5 text-xs font-bold text-white shadow-card hover:opacity-90 active:scale-98 cursor-pointer transition-opacity"
                type="button"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Export</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
export { PDFExporter };
export type { PDFTemplate };

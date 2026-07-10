import React from "react";
import { Eye, FileDown, Trash2, ShieldCheck, RefreshCw, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface GeneratedReport {
  id: string;
  name: string;
  created: string; // YYYY-MM-DD
  fileType: "PDF" | "CSV" | "XLSX";
  status: "Completed" | "Compiling" | "Failed";
}

interface ReportTableProps {
  reports: GeneratedReport[];
  onDownload: (report: GeneratedReport) => void;
  onDelete: (id: string) => void;
  onPreview: (report: GeneratedReport) => void;
}

export default function ReportTable({
  reports,
  onDownload,
  onDelete,
  onPreview,
}: ReportTableProps) {
  return (
    <div className="overflow-hidden rounded-card border border-border/40 bg-card/45 shadow-card backdrop-blur-md text-left">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border/40 bg-black/[0.02] text-xs font-semibold uppercase tracking-wider text-muted select-none">
              <th className="px-6 py-4">Report Name</th>
              <th className="px-6 py-4">Created Date</th>
              <th className="px-6 py-4">File Type</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            <AnimatePresence mode="popLayout">
              {reports.map((rep) => (
                <motion.tr
                  key={rep.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="group transition-colors hover:bg-black/[0.01]"
                >
                  {/* Name */}
                  <td className="px-6 py-4 font-bold text-text-h">
                    {rep.name}
                  </td>

                  {/* Created */}
                  <td className="px-6 py-4 text-muted font-medium">
                    {rep.created}
                  </td>

                  {/* File Type */}
                  <td className="px-6 py-4 font-semibold text-muted">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-black uppercase border ${
                      rep.fileType === "PDF"
                        ? "bg-red-500/10 text-red-500 border-red-500/15"
                        : rep.fileType === "CSV"
                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/15"
                        : "bg-blue-500/10 text-blue-500 border-blue-500/15"
                    }`}>
                      {rep.fileType}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      rep.status === "Completed"
                        ? "bg-positive/10 text-positive"
                        : rep.status === "Compiling"
                        ? "bg-warning/10 text-warning animate-pulse"
                        : "bg-negative/10 text-negative"
                    }`}>
                      {rep.status === "Compiling" && (
                        <RefreshCw className="h-3 w-3 animate-spin" />
                      )}
                      {rep.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onPreview(rep)}
                        className="rounded-full p-1.5 text-muted hover:bg-black/5 hover:text-text transition-colors cursor-pointer"
                        title="Preview report"
                        type="button"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        disabled={rep.status !== "Completed"}
                        onClick={() => onDownload(rep)}
                        className="rounded-full p-1.5 text-muted hover:bg-black/5 hover:text-text disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                        title="Download report"
                        type="button"
                      >
                        <FileDown className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(rep.id)}
                        className="rounded-full p-1.5 text-muted hover:bg-negative/10 hover:text-negative transition-colors cursor-pointer"
                        title="Delete report"
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>

            {reports.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <div className="mx-auto flex max-w-[340px] flex-col items-center justify-center">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-border/20 text-muted mb-4 animate-pulse">
                      <XCircle className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-text-h">No generated reports logged</h4>
                    <p className="mt-1 text-xs text-muted leading-relaxed">
                      Compile monthly, yearly, or category summaries to populate this document ledger.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export { ReportTable };

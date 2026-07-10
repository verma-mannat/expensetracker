import React, { useState } from "react";
import { Search, FileDown, Trash2, ShieldCheck, FolderOpen, ArrowDownAZ } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface ExportedFile {
  id: string;
  name: string;
  type: "PDF" | "CSV" | "JSON";
  size: string; // e.g. "45 KB"
  created: string; // YYYY-MM-DD
}

interface FileManagerProps {
  files: ExportedFile[];
  onDownload: (file: ExportedFile) => void;
  onDelete: (id: string) => void;
}

export default function FileManager({ files, onDownload, onDelete }: FileManagerProps) {
  const [query, setQuery] = useState("");

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase()) ||
    f.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      
      {/* Header & Search Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/20 pb-4">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5 text-primary" />
          <h4 className="text-sm font-bold text-text-h uppercase tracking-wider">
            Exported File Archive
          </h4>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search archived files..."
            className="w-full rounded-inner border border-border/60 bg-bg/50 py-2 pl-9 pr-4 text-xs text-text-h focus:outline-none focus:border-primary/50"
          />
        </div>
      </div>

      {/* Files list table */}
      <div className="overflow-x-auto rounded-inner border border-border/30 bg-bg/10">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border/30 bg-black/[0.02] text-[10px] font-bold uppercase tracking-wider text-muted select-none">
              <th className="px-4 py-3">File Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Size</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/20 text-xs font-semibold text-muted">
            <AnimatePresence mode="popLayout">
              {filtered.map((file) => (
                <motion.tr
                  key={file.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="hover:bg-black/[0.01]"
                >
                  <td className="px-4 py-3.5 font-bold text-text-h">
                    {file.name}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[9px] font-black uppercase ${
                      file.type === "PDF"
                        ? "bg-red-500/10 text-red-500"
                        : file.type === "CSV"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-blue-500/10 text-blue-500"
                    }`}>
                      {file.type}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{file.size}</td>
                  <td className="px-4 py-3.5 text-muted">{file.created}</td>
                  <td className="px-4 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onDownload(file)}
                        className="rounded-full p-1 hover:bg-black/5 hover:text-text cursor-pointer transition-colors"
                        title="Download file"
                        type="button"
                      >
                        <FileDown className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(file.id)}
                        className="rounded-full p-1 hover:bg-negative/10 hover:text-negative cursor-pointer transition-colors"
                        title="Delete file"
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>

            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-muted font-semibold">
                  No matches located in file archive.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export { FileManager };

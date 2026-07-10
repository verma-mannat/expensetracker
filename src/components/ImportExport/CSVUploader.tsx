import React, { useState, useRef } from "react";
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2, RefreshCw, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import { toast } from "react-hot-toast";

// Realistic mock parsed transactions for import preview
const MOCK_IMPORTED_TXS = [
  { merchant: "Spencers Groceries", title: "Monthly provisions buy", category: "Food", amount: 450, paymentMethod: "Debit Card", type: "expense" as const, status: "Completed" as const, date: "2026-07-10", notes: "Imported via CSV file" },
  { merchant: "Ola Uber transit", title: "Commute rideshares fee", category: "Transport", amount: 180, paymentMethod: "Apple Pay", type: "expense" as const, status: "Completed" as const, date: "2026-07-10", notes: "Imported via CSV file" },
  { merchant: "Upwork Global Ltd", title: "Freelance UI Project", category: "Salary", amount: 5000, paymentMethod: "Bank Transfer", type: "income" as const, status: "Completed" as const, date: "2026-07-10", notes: "Imported via CSV file" },
];

export default function CSVUploader() {
  const { addTransaction } = useTransactions();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [parsedData, setParsedData] = useState<typeof MOCK_IMPORTED_TXS | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const validateAndProcessFile = (selectedFile: File) => {
    setErrorMsg("");
    setParsedData(null);
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    
    if (ext !== "csv" && ext !== "xlsx" && ext !== "xls") {
      setErrorMsg("Invalid file format. Only CSV or Excel sheets are accepted.");
      toast.error("File validation failed");
      return;
    }

    setFile(selectedFile);
    simulateUpload();
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setParsedData(MOCK_IMPORTED_TXS);
          toast.success("CSV Uploaded and Parsed Successfully");
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const handleConfirmImport = () => {
    if (!parsedData) return;

    // Add each transaction into the global context
    parsedData.forEach((tx) => {
      addTransaction(tx);
    });

    toast.success(`Successfully imported ${parsedData.length} transactions into ledger!`);
    handleReset();
  };

  const handleReset = () => {
    setFile(null);
    setUploadProgress(0);
    setParsedData(null);
    setErrorMsg("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h uppercase tracking-wider border-b border-border/20 pb-3 mb-4">
          CSV Import Center
        </h4>
      </div>

      {/* Drag & Drop Upload Zone */}
      {!file && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-inner p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
            dragActive
              ? "border-primary bg-primary/5 scale-[1.01]"
              : "border-border/60 hover:border-primary/40 hover:bg-bg/20"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv, .xlsx, .xls"
            onChange={handleFileChange}
            className="hidden"
          />
          <Upload className="h-10 w-10 text-muted mb-4 group-hover:scale-110 transition-transform" />
          <p className="text-xs font-bold text-text-h">
            Drag & drop CSV files here, or <span className="text-primary hover:underline">browse files</span>
          </p>
          <p className="text-[10px] text-muted mt-1.5 uppercase font-bold tracking-wide">
            Accepted formats: CSV, XLS, XLSX (Max 8MB)
          </p>
        </div>
      )}

      {/* Uploading Progress State */}
      {isUploading && (
        <div className="p-6 rounded-inner bg-bg/40 border border-border/30 space-y-3.5 animate-pulse">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span className="flex items-center gap-1.5">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" />
              Uploading & parsing {file?.name}...
            </span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="relative h-2 w-full rounded-full bg-bg overflow-hidden border border-border/10">
            <div className="absolute h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
          </div>
        </div>
      )}

      {/* Error state */}
      {errorMsg && (
        <div className="p-4 rounded-inner bg-negative/10 border border-negative/15 text-negative flex items-start gap-2.5 text-xs font-semibold">
          <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold">Import failed</div>
            <div>{errorMsg}</div>
            <button onClick={handleReset} className="text-primary hover:underline font-bold mt-1 text-[10px] uppercase block">
              Try another file
            </button>
          </div>
        </div>
      )}

      {/* Preview Imported Data */}
      <AnimatePresence>
        {parsedData && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 pt-2"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-muted border-b border-border/20 pb-2">
              <span className="flex items-center gap-1.5 text-emerald-500 font-extrabold">
                <CheckCircle2 className="h-4 w-4" />
                Parsed {file?.name} successfully
              </span>
              <button onClick={handleReset} className="text-muted hover:text-text cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-x-auto rounded-inner border border-border/30 bg-bg/20">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/30 bg-black/[0.02] text-[10px] font-bold uppercase tracking-wider text-muted select-none">
                    <th className="px-4 py-3">Merchant / Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20 text-xs font-semibold text-muted">
                  {parsedData.map((tx, idx) => (
                    <tr key={idx} className="text-text-h">
                      <td className="px-4 py-3.5">
                        <div className="leading-tight">
                          <div className="font-bold text-text-h">{tx.merchant}</div>
                          <div className="text-[10px] text-muted">{tx.title}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="bg-bg px-2 py-0.5 rounded border border-border/25">{tx.category}</span>
                      </td>
                      <td className="px-4 py-3.5 text-muted">{tx.paymentMethod}</td>
                      <td className={`px-4 py-3.5 font-bold ${tx.type === "income" ? "text-positive" : "text-text-h"}`}>
                        {tx.type === "income" ? "+" : "-"}
                        {formatCurrency(tx.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Confirm additions triggers */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={handleReset}
                className="rounded-inner border border-border px-4 py-2 text-xs font-semibold text-text hover:bg-black/5 cursor-pointer"
                type="button"
              >
                Clear File
              </button>
              <button
                onClick={handleConfirmImport}
                className="rounded-inner bg-primary px-5 py-2 text-xs font-bold text-white shadow-card hover:opacity-90 active:scale-98 cursor-pointer"
                type="button"
              >
                Confirm Import Data
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export { CSVUploader };

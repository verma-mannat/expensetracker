import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  Upload,
  FileDown,
  Sparkles,
  Plus,
} from "lucide-react";
import { motion } from "motion/react";
import { useTransactions } from "../context/TransactionsContext";
import { toast } from "react-hot-toast";

interface Ripple {
  x: number;
  y: number;
  id: number;
}

interface ActionButtonProps {
  label: string;
  icon: React.ReactNode;
  gradient: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function ActionButton({ label, icon, gradient, onClick }: ActionButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handlePointerDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    onClick(e);
  };

  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripples[0].id));
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handlePointerDown}
      className={`relative overflow-hidden flex items-center gap-3 rounded-inner px-4 py-3 text-sm font-semibold text-white shadow-md ${gradient} transition-all duration-200`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>

      {/* Ripple render */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white/20 rounded-full animate-ping pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 120,
            height: 120,
            animation: "ripple-effect 0.6s linear",
          }}
        />
      ))}
    </motion.button>
  );
}

export default function QuickActions() {
  const { openAddModal } = useTransactions();

  const handleImportCSV = () => {
    toast.success("CSV template parsed. 12 transactions imported successfully! (Mocked)");
  };

  const handleExportPDF = () => {
    toast.loading("Generating PDF expense summary...", { id: "pdf-export" });
    setTimeout(() => {
      toast.success("PDF report downloaded successfully!", { id: "pdf-export" });
    }, 1800);
  };

  const handleGenerateReport = () => {
    toast.loading("Analyzing spending trends...", { id: "report" });
    setTimeout(() => {
      toast.success("Report generated! Insight: You spent 12% less than last month.", {
        id: "report",
        icon: "💡",
      });
    }, 2000);
  };

  return (
    <div className="glass rounded-card p-6 shadow-card transition-all duration-300 hover:shadow-lift">
      <h3 className="font-semibold text-text mb-4">Quick Actions</h3>

      <div className="flex flex-col gap-3">
        <ActionButton
          label="Add Income"
          icon={<TrendingUp className="h-4.5 w-4.5" />}
          gradient="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
          onClick={() => openAddModal("income")}
        />
        <ActionButton
          label="Add Expense"
          icon={<TrendingDown className="h-4.5 w-4.5" />}
          gradient="bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600"
          onClick={() => openAddModal("expense")}
        />
        <ActionButton
          label="Import CSV"
          icon={<Upload className="h-4.5 w-4.5" />}
          gradient="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
          onClick={handleImportCSV}
        />
        <ActionButton
          label="Export PDF"
          icon={<FileDown className="h-4.5 w-4.5" />}
          gradient="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          onClick={handleExportPDF}
        />
        <ActionButton
          label="Generate Report"
          icon={<Sparkles className="h-4.5 w-4.5" />}
          gradient="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600"
          onClick={handleGenerateReport}
        />
      </div>

      {/* Adding custom ripple css class to index.css if needed, but pure inline style handles timing */}
      <style>{`
        @keyframes ripple-effect {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(2.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Global Floating Action Button Component
export function FloatingActionButton() {
  const { openAddModal, isModalOpen } = useTransactions();

  if (isModalOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <motion.button
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => openAddModal("expense")}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-2xl hover:shadow-lift transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40"
        title="Quick Transaction"
        aria-label="Add Transaction"
      >
        <Plus className="h-6 w-6" />
      </motion.button>
    </div>
  );
}

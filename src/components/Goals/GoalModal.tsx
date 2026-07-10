import React, { useState, useEffect } from "react";
import { X, Sparkles, Target } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Goal } from "../../context/GoalsContext";

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goal: Omit<Goal, "id" | "contributions">) => void;
  editingGoal?: Goal | null;
}

const CATEGORIES = ["Savings", "Electronics", "Travel", "Education", "Vehicle", "Property", "Investment", "Other"];
const PRIORITIES = ["High", "Medium", "Low"];
const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ec4899", "#06b6d4", "#f43f5e", "#a855f7"];

export default function GoalModal({ isOpen, onClose, onSave, editingGoal }: GoalModalProps) {
  const [name, setName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [category, setCategory] = useState("Savings");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [color, setColor] = useState("#4f46e5");
  const [notes, setNotes] = useState("");

  // Sync state with editing target or defaults
  useEffect(() => {
    if (isOpen) {
      if (editingGoal) {
        setName(editingGoal.name);
        setTargetAmount(editingGoal.targetAmount.toString());
        setSavedAmount(editingGoal.savedAmount.toString());
        setDeadline(editingGoal.deadline);
        setCategory(editingGoal.category);
        setPriority(editingGoal.priority);
        setColor(editingGoal.color);
        setNotes(editingGoal.notes || "");
      } else {
        setName("");
        setTargetAmount("");
        setSavedAmount("0");
        setDeadline("");
        setCategory("Savings");
        setPriority("Medium");
        setColor("#4f46e5");
        setNotes("");
      }
    }
  }, [isOpen, editingGoal]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetVal = parseFloat(targetAmount);
    const savedVal = parseFloat(savedAmount) || 0;

    if (!name.trim() || isNaN(targetVal) || targetVal <= 0 || !deadline) return;

    onSave({
      name: name.trim(),
      targetAmount: targetVal,
      savedAmount: Math.min(savedVal, targetVal),
      deadline,
      category,
      priority,
      color,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-lg z-10 overflow-hidden rounded-card border border-border/40 bg-card/75 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-4">
            <h3 className="text-xl font-bold text-text-h flex items-center gap-1.5">
              <Target className="h-5 w-5 text-primary" />
              {editingGoal ? "Edit Goal parameters" : "Create New Goal"}
            </h3>
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
            
            {/* Goal Name */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Goal Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vacation Fund"
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
              />
            </div>

            {/* Target and Current Savings Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Target Goal Amount ($)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Current Savings Balance ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={savedAmount}
                  onChange={(e) => setSavedAmount(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
                />
              </div>
            </div>

            {/* Category and Priority Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Classification Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Priority Rating
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Deadline and Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Deadline Date
                </label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Visual theme color
                </label>
                <div className="flex items-center gap-2 h-9">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`h-6 w-6 rounded-full border transition-all cursor-pointer ${
                        color === c ? "border-white ring-2 ring-primary/40 scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Goal Notes / Description
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Save 10% monthly income"
                rows={2}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none"
              />
            </div>

            {/* Form actions footer */}
            <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="rounded-inner border border-border px-5 py-2 text-sm font-semibold text-text hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-inner bg-primary px-6 py-2 text-sm font-semibold text-white hover:opacity-90 active:scale-98"
              >
                Save
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
export { GoalModal };

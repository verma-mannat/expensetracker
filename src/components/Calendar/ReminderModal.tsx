import React, { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useReminders } from "../../context/RemindersContext";
import { toast } from "react-hot-toast";

export default function ReminderModal() {
  const { isReminderModalOpen, setReminderModalOpen, addReminder } = useReminders();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState<"salary" | "bill" | "subscription" | "goal" | "reminder">("bill");
  const [repeat, setRepeat] = useState<"None" | "Weekly" | "Monthly" | "Yearly">("Monthly");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isReminderModalOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "Title is required";
    
    const parsedAmount = parseFloat(amount);
    if (!amount) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = "Amount must be a positive number";
    }

    if (!date) newErrors.date = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    setTitle("");
    setAmount("");
    setDate("");
    setCategory("bill");
    setRepeat("Monthly");
    setPriority("Medium");
    setNotes("");
    setErrors({});
    setReminderModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    addReminder({
      title: title.trim(),
      amount: parseFloat(amount),
      date,
      category,
      repeat,
      priority,
      notes: notes.trim(),
      status: "Pending",
    });

    toast.success("Reminder added successfully!");
    handleClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-md z-10 overflow-hidden rounded-card border border-border/40 bg-card/75 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-4">
            <h3 className="text-xl font-bold text-text-h">Add Event Reminder</h3>
            <button
              onClick={handleClose}
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Event Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Car Insurance Renew"
                className={`w-full rounded-inner border bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.title ? "border-negative focus:border-negative" : "border-border/60 focus:border-primary/50"
                }`}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-negative font-medium">{errors.title}</p>
              )}
            </div>

            {/* Grid Fields */}
            <div className="grid grid-cols-2 gap-4">
              {/* Amount */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Amount ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className={`w-full rounded-inner border bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.amount ? "border-negative focus:border-negative" : "border-border/60 focus:border-primary/50"
                  }`}
                />
                {errors.amount && (
                  <p className="mt-1 text-xs text-negative font-medium">{errors.amount}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Due Date *
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full rounded-inner border bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.date ? "border-negative focus:border-negative" : "border-border/60 focus:border-primary/50"
                  }`}
                />
                {errors.date && (
                  <p className="mt-1 text-xs text-negative font-medium">{errors.date}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Type *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50"
                >
                  <option value="bill">🔴 Bill</option>
                  <option value="subscription">🟠 Subscription</option>
                  <option value="salary">🟢 Salary</option>
                  <option value="goal">🔵 Goal</option>
                  <option value="reminder">🟣 Reminder</option>
                </select>
              </div>

              {/* Repeat */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Repeat *
                </label>
                <select
                  value={repeat}
                  onChange={(e) => setRepeat(e.target.value as any)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50"
                >
                  <option value="None">None</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Priority
              </label>
              <div className="flex rounded-inner bg-bg/50 p-1 border border-border/30 gap-1">
                {(["Low", "Medium", "High"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 rounded-inner py-1 text-xs font-bold transition-all duration-200 ${
                      priority === p
                        ? p === "High"
                          ? "bg-negative text-white"
                          : p === "Medium"
                          ? "bg-warning text-white"
                          : "bg-primary text-white"
                        : "text-muted hover:text-text"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional descriptions..."
                rows={2}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50 resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
              <button
                type="button"
                onClick={handleClose}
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

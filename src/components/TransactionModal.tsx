import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTransactions } from "../context/TransactionsContext";
import { toast } from "react-hot-toast";

const CATEGORIES = [
  { name: "Food", emoji: "🍔" },
  { name: "Transport", emoji: "🚕" },
  { name: "Rent", emoji: "🏠" },
  { name: "Entertainment", emoji: "🎮" },
  { name: "Education", emoji: "📚" },
  { name: "Software", emoji: "💻" },
  { name: "Health", emoji: "❤️" },
  { name: "Shopping", emoji: "🛒" },
  { name: "Gifts", emoji: "🎁" },
  { name: "Salary", emoji: "💼" },
  { name: "Investments", emoji: "📈" },
  { name: "Utilities", emoji: "💡" },
];

const PAYMENT_METHODS = [
  "Credit Card",
  "Debit Card",
  "Apple Pay",
  "PayPal",
  "Bank Transfer",
];

export default function TransactionModal() {
  const {
    isModalOpen,
    modalType,
    editingTransaction,
    addTransaction,
    updateTransaction,
    closeModal,
  } = useTransactions();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [merchant, setMerchant] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isModalOpen) {
      if (editingTransaction) {
        setTitle(editingTransaction.title);
        setAmount(editingTransaction.amount.toString());
        setType(editingTransaction.type);
        setCategory(editingTransaction.category);
        setDate(editingTransaction.date);
        setMerchant(editingTransaction.merchant);
        setPaymentMethod(editingTransaction.paymentMethod);
        setNotes(editingTransaction.notes || "");
      } else {
        setTitle("");
        setAmount("");
        setType(modalType);
        setCategory(modalType === "income" ? "Salary" : "Food");
        setDate(new Date().toISOString().split("T")[0]);
        setMerchant("");
        setPaymentMethod("Credit Card");
        setNotes("");
      }
      setErrors({});
    }
  }, [isModalOpen, editingTransaction, modalType]);

  // Sync category if type changes manually in the modal
  useEffect(() => {
    if (!editingTransaction && isModalOpen) {
      setCategory(type === "income" ? "Salary" : "Food");
    }
  }, [type, editingTransaction, isModalOpen]);

  if (!isModalOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "Title is required";
    if (!merchant.trim()) newErrors.merchant = "Merchant is required";
    
    const parsedAmount = parseFloat(amount);
    if (!amount) {
      newErrors.amount = "Amount is required";
    } else if (isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = "Amount must be a positive number";
    }
    
    if (!date) newErrors.date = "Date is required";
    if (!category) newErrors.category = "Category is required";
    if (!paymentMethod) newErrors.paymentMethod = "Payment method is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    const transactionData = {
      title: title.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date,
      merchant: merchant.trim(),
      paymentMethod,
      notes: notes.trim(),
      status: "Completed" as const,
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData);
      toast.success("Transaction updated successfully!");
    } else {
      addTransaction(transactionData);
      toast.success("Transaction added successfully!");
    }
    closeModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Modal body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-lg z-10 overflow-hidden rounded-card border border-border/40 bg-card/75 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        >
          {/* Top header */}
          <div className="flex items-center justify-between border-b border-border/40 pb-4">
            <h3 className="text-xl font-bold text-text-h">
              {editingTransaction ? "Edit Transaction" : `Add ${type === "income" ? "Income" : "Expense"}`}
            </h3>
            <button
              onClick={closeModal}
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-black/5 hover:text-text"
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Type Selector (Toggles between Income / Expense) */}
            <div className="flex rounded-inner bg-bg/50 p-1 border border-border/30">
              <button
                type="button"
                onClick={() => setType("income")}
                className={`flex-1 rounded-inner py-1.5 text-sm font-semibold transition-all duration-200 ${
                  type === "income"
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted hover:text-text"
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() => setType("expense")}
                className={`flex-1 rounded-inner py-1.5 text-sm font-semibold transition-all duration-200 ${
                  type === "expense"
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted hover:text-text"
                }`}
              >
                Expense
              </button>
            </div>

            {/* Grid fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Electric Bill"
                  className={`w-full rounded-inner border bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.title ? "border-negative focus:border-negative" : "border-border/60 focus:border-primary/50"
                  }`}
                />
                {errors.title && (
                  <p className="mt-1 text-xs text-negative font-medium">{errors.title}</p>
                )}
              </div>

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

              {/* Merchant */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Merchant *
                </label>
                <input
                  type="text"
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  placeholder="e.g. PG&E"
                  className={`w-full rounded-inner border bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.merchant ? "border-negative focus:border-negative" : "border-border/60 focus:border-primary/50"
                  }`}
                />
                {errors.merchant && (
                  <p className="mt-1 text-xs text-negative font-medium">{errors.merchant}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Date *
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
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                >
                  {CATEGORIES.filter((c) => {
                    if (type === "income") return c.name === "Salary" || c.name === "Investments" || c.name === "Gifts";
                    return c.name !== "Salary";
                  }).map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.emoji} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-1.5">
                  Payment Method *
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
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
                placeholder="Add optional notes here..."
                rows={3}
                className="w-full rounded-inner border border-border/60 bg-bg/50 px-3.5 py-2 text-sm text-text-h focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 border-t border-border/40 pt-4 mt-6">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-inner border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-inner bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-98"
              >
                {editingTransaction ? "Save Changes" : "Create Transaction"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

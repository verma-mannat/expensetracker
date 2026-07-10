import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Target, ShieldAlert } from "lucide-react";
import { useGoals, Goal } from "../../context/GoalsContext";
import GoalProgress from "../../components/Goals/GoalProgress";
import GoalCard from "../../components/Goals/GoalCard";
import GoalModal from "../../components/Goals/GoalModal";
import GoalSummary from "../../components/Goals/GoalSummary";
import { toast } from "react-hot-toast";

export default function Goals() {
  const { goals, addGoal, updateGoal, deleteGoal, selectedGoalId, setSelectedGoalId, addFunds } = useGoals();
  
  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  
  // inline contribution modal helper
  const [depositGoalId, setDepositGoalId] = useState<string | null>(null);
  const [depositAmt, setDepositAmt] = useState("");

  const handleSaveGoal = (goalFields: Omit<Goal, "id" | "contributions">) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, goalFields);
      toast.success("Goal successfully updated!");
    } else {
      addGoal(goalFields);
      toast.success("New Goal successfully established!");
    }
    setEditingGoal(null);
  };

  const handleEditClick = (g: Goal) => {
    setEditingGoal(g);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    if (window.confirm("Are you sure you want to delete this financial goal?")) {
      deleteGoal(id);
      toast.success("Goal successfully deleted");
    }
  };

  const handleDepositConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositGoalId) return;

    const val = parseFloat(depositAmt);
    if (isNaN(val) || val <= 0) return;

    addFunds(depositGoalId, val, "Manual Dashboard Deposit");
    setDepositGoalId(null);
    setDepositAmt("");
    toast.success("Deposit confirmed successfully!");
  };

  // Find selected goal object
  const selectedGoal = goals.find((g) => g.id === selectedGoalId);

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8 text-left">
      <AnimatePresence mode="wait">
        {selectedGoal ? (
          <motion.div
            key="summary-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <GoalSummary
              goal={selectedGoal}
              onBack={() => setSelectedGoalId(null)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-text-h">
                  Savings Goals Dashboard
                </h1>
                <p className="mt-1 text-sm text-muted">
                  Create, update, and route savings allocations toward targeted milestone purchases.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingGoal(null);
                  setIsModalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-card hover:opacity-90 active:scale-98 cursor-pointer transition-all self-start"
                type="button"
              >
                <Plus className="h-4.5 w-4.5" />
                Add New Goal
              </button>
            </div>

            {/* Dashboard top summary cards */}
            <GoalProgress />

            {/* Empty state conditional checking */}
            {goals.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-card border border-border/40 bg-card/45 p-12 shadow-card backdrop-blur-md flex flex-col items-center justify-center text-center max-w-md mx-auto"
              >
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary mb-6 animate-bounce">
                  <Target className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-black text-text-h">No financial goals established yet</h2>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  Unlock progress milestone bars and predicted timing paths by configuring targets like emergencies, laptop upgrades, or holiday travels.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-card hover:opacity-90 active:scale-98 transition-all"
                  type="button"
                >
                  <Plus className="h-4.5 w-4.5" />
                  Create Goal
                </button>
              </motion.div>
            ) : (
              /* Goals Grid list */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goals.map((g) => (
                  <GoalCard
                    key={g.id}
                    goal={g}
                    onAddMoneyClick={() => setDepositGoalId(g.id)}
                    onEditClick={() => handleEditClick(g)}
                    onDeleteClick={() => handleDeleteClick(g.id)}
                    onViewDetailsClick={() => setSelectedGoalId(g.id)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Goal Add/Edit parameters modal trigger */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingGoal(null);
        }}
        onSave={handleSaveGoal}
        editingGoal={editingGoal}
      />

      {/* Inline Quick fund deposit trigger overlay modal */}
      <AnimatePresence>
        {depositGoalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDepositGoalId(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm z-10 rounded-card border border-border/40 bg-card/80 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4">
                <h4 className="font-bold text-text-h text-sm">Add Savings Deposit</h4>
                <button
                  onClick={() => setDepositGoalId(null)}
                  className="text-muted hover:text-text"
                  type="button"
                >
                  <Plus className="h-5 w-5 rotate-45" />
                </button>
              </div>

              <form onSubmit={handleDepositConfirm} className="space-y-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
                    Deposit Amount ($)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={depositAmt}
                    onChange={(e) => setDepositAmt(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border/10">
                  <button
                    type="button"
                    onClick={() => setDepositGoalId(null)}
                    className="rounded-inner border border-border px-4 py-1.5 text-xs font-semibold text-text hover:bg-black/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-inner bg-primary px-5 py-1.5 text-xs font-bold text-white hover:opacity-90 active:scale-98"
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
export { Goals };

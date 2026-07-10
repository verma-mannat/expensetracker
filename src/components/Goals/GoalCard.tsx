import React from "react";
import { motion } from "motion/react";
import { Pencil, Trash2, PlusCircle, Eye, Calendar, Sparkles } from "lucide-react";
import { Goal } from "../../context/GoalsContext";
import { formatCurrency } from "../../lib/format";

interface GoalCardProps {
  goal: Goal;
  onAddMoneyClick: () => void;
  onEditClick: () => void;
  onDeleteClick: () => void;
  onViewDetailsClick: () => void;
}

export default function GoalCard({
  goal,
  onAddMoneyClick,
  onEditClick,
  onDeleteClick,
  onViewDetailsClick,
}: GoalCardProps) {
  const isCompleted = goal.savedAmount >= goal.targetAmount;
  const pct = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.savedAmount;

  // Circular gauge config (R=30, C = 2*PI*R = 188.49)
  const circ = 2 * Math.PI * 30;
  const strokeOffset = circ - (pct / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[300px] cursor-default group"
    >
      {/* Side Glow Line Indicator */}
      <div
        className="absolute top-0 bottom-0 left-0 w-1.5 transition-all group-hover:w-2"
        style={{ backgroundColor: goal.color }}
      />

      {/* Header Row */}
      <div className="flex items-start justify-between pl-2">
        <div className="space-y-1 min-w-0">
          <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">
            {goal.category}
          </span>
          <h4 className="font-extrabold text-text-h text-base truncate pr-2 group-hover:text-primary transition-colors">
            {goal.name}
          </h4>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-tight ${
            isCompleted ? "bg-emerald-500/10 text-emerald-500" : "bg-primary/10 text-primary"
          }`}>
            {isCompleted ? "Completed 🎉" : `${goal.priority} Priority`}
          </span>
        </div>

        {/* Circular Progress Gauge */}
        <div className="relative flex items-center justify-center h-16 w-16 shrink-0 select-none">
          <svg className="transform -rotate-90 w-full h-full">
            <circle cx="32" cy="32" r="26" className="stroke-bg fill-none" strokeWidth="5" />
            <circle
              cx="32"
              cy="32"
              r="26"
              className="fill-none transition-all duration-500"
              strokeWidth="5"
              strokeDasharray={circ}
              strokeDashoffset={strokeOffset}
              stroke={goal.color}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-xs font-black text-text-h">
            {Math.round(pct)}%
          </span>
        </div>
      </div>

      {/* Target & Current balance content */}
      <div className="mt-4 grid grid-cols-2 gap-4 pl-2 text-xs font-semibold">
        <div className="space-y-1">
          <span className="text-[10px] text-muted uppercase block">Saved Balance</span>
          <span className="text-sm font-extrabold text-text-h">
            {formatCurrency(goal.savedAmount)}
          </span>
        </div>
        <div className="space-y-1 border-l border-border/20 pl-4">
          <span className="text-[10px] text-muted uppercase block">Target Goal</span>
          <span className="text-sm font-extrabold text-text-h">
            {formatCurrency(goal.targetAmount)}
          </span>
        </div>
      </div>

      {/* Deadline Info bar */}
      <div className="mt-4 flex items-center justify-between pl-2 text-[10px] font-bold text-muted border-t border-border/20 pt-3">
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          <span>Due: {goal.deadline}</span>
        </span>
        <span>
          {isCompleted ? "Milestone Unlocked" : `Remaining: ${formatCurrency(remaining)}`}
        </span>
      </div>

      {/* Action triggers footer */}
      <div className="mt-5 flex gap-2 border-t border-border/10 pt-4">
        {/* View Details */}
        <button
          onClick={onViewDetailsClick}
          className="flex-1 inline-flex items-center justify-center gap-1 rounded-inner bg-bg/50 border border-border/60 hover:bg-black/5 text-muted hover:text-text px-3 py-2 text-xs font-semibold cursor-pointer transition-all"
          title="Details"
          type="button"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Details</span>
        </button>

        {/* Add Money (Disabled if completed) */}
        {!isCompleted && (
          <button
            onClick={onAddMoneyClick}
            className="inline-flex items-center justify-center gap-1 rounded-inner bg-primary/10 border border-primary/20 text-primary hover:bg-primary/25 px-3 py-2 text-xs font-bold cursor-pointer transition-all"
            title="Deposit savings"
            type="button"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Fund</span>
          </button>
        )}

        {/* Edit Button */}
        <button
          onClick={onEditClick}
          className="rounded-inner border border-border/60 p-2 text-muted hover:bg-black/5 hover:text-text cursor-pointer transition-colors"
          title="Edit parameters"
          type="button"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>

        {/* Delete Button */}
        <button
          onClick={onDeleteClick}
          className="rounded-inner border border-border/60 p-2 text-muted hover:bg-negative/10 hover:text-negative cursor-pointer transition-colors"
          title="Delete goal"
          type="button"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
export { GoalCard };

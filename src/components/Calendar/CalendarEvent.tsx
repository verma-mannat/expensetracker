import React from "react";
import {
  Briefcase,
  AlertTriangle,
  Play,
  Target,
  Bell,
  CheckCircle,
  XCircle,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { Reminder, useReminders } from "../../context/RemindersContext";
import { formatCurrency } from "../../lib/format";

const CATEGORY_MAP: Record<Reminder["category"], { icon: any; color: string; bg: string }> = {
  salary: { icon: Briefcase, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  bill: { icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
  subscription: { icon: Play, color: "text-orange-500", bg: "bg-orange-500/10" },
  goal: { icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" },
  reminder: { icon: Bell, color: "text-purple-500", bg: "bg-purple-500/10" },
};

interface CalendarEventProps {
  event: Reminder;
  index: number;
}

export default function CalendarEvent({ event, index }: CalendarEventProps) {
  const { deleteReminder, toggleStatus } = useReminders();
  const config = CATEGORY_MAP[event.category] || { icon: Bell, color: "text-primary", bg: "bg-primary/10" };
  const Icon = config.icon;

  const isCompleted = event.status === "Completed" || event.status === "Paid";

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.01 }}
      className={`group relative flex items-center justify-between rounded-inner border border-border/20 bg-bg/20 p-4 shadow-sm hover:bg-bg/40 transition-all ${
        isCompleted ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Category Icon */}
        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-inner ${config.bg} ${config.color}`}>
          <Icon className="h-5 w-5" />
        </div>

        {/* Details */}
        <div className="leading-tight min-w-0">
          <h4 className={`text-sm font-bold text-text-h truncate ${isCompleted ? "line-through text-muted" : ""}`}>
            {event.title}
          </h4>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted font-medium">
            <span>{event.date}</span>
            <span>•</span>
            <span className="capitalize">{event.category}</span>
            {event.notes && (
              <>
                <span>•</span>
                <span className="truncate max-w-[120px]">{event.notes}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Amount & Status Badge & Trash */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="text-right">
          <p className="font-extrabold text-text-h text-sm tracking-tight">{formatCurrency(event.amount)}</p>
          <span
            onClick={() => toggleStatus(event.id)}
            className={`inline-flex items-center gap-0.5 mt-1 rounded-full px-2 py-0.5 text-[9px] font-black uppercase cursor-pointer transition-colors ${
              isCompleted
                ? "bg-positive/10 text-positive hover:bg-positive/20"
                : "bg-warning/10 text-warning hover:bg-warning/20"
            }`}
          >
            {isCompleted ? <CheckCircle className="h-2.5 w-2.5" /> : <XCircle className="h-2.5 w-2.5" />}
            {event.status}
          </span>
        </div>

        {/* Priority and Trash delete */}
        <div className="flex flex-col items-end justify-between h-9">
          <span className={`text-[9px] font-bold uppercase tracking-wider ${
            event.priority === "High"
              ? "text-negative"
              : event.priority === "Medium"
              ? "text-warning"
              : "text-muted"
          }`}>
            {event.priority}
          </span>
          
          <button
            onClick={() => deleteReminder(event.id)}
            className="opacity-0 group-hover:opacity-100 rounded-full p-1 text-muted hover:bg-negative/10 hover:text-negative transition-all"
            title="Delete Event"
            type="button"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

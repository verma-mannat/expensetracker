import React from "react";
import { motion } from "motion/react";
import { Activity, Landmark, Target, Award, ShieldAlert } from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";

export default function ActivityTimeline() {
  const { transactions } = useTransactions();

  // Create combined activity list
  const recentTxs = transactions.slice(0, 3).map((tx) => ({
    id: tx.id,
    type: "transaction",
    title: `${tx.type === "income" ? "Received from" : "Paid to"} ${tx.merchant}`,
    desc: `${tx.title} (${tx.category})`,
    amt: `${tx.type === "income" ? "+" : "-"}${formatCurrency(tx.amount)}`,
    date: tx.date,
    icon: Landmark,
    color: tx.type === "income" ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/15" : "text-text-h bg-bg border-border/15",
  }));

  const staticActivities = [
    {
      id: "act-1",
      type: "goal",
      title: "Funds allocated to Macbook Pro Laptop Goal",
      desc: "Allocated ₹20,000 to targets",
      amt: "+₹20,000",
      date: "2026-07-08",
      icon: Target,
      color: "text-primary bg-primary/10 border-primary/15",
    },
    {
      id: "act-2",
      type: "achievement",
      title: "Unlocked Achievement: stay under budget",
      desc: "Earned +300 XP Planner status",
      amt: "+300 XP",
      date: "2026-07-10",
      icon: Award,
      color: "text-purple-500 bg-purple-500/10 border-purple-500/15",
    },
  ];

  const allActivities = [...recentTxs, ...staticActivities].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h uppercase tracking-wider border-b border-border/20 pb-3 mb-4 flex items-center gap-1.5">
          <Activity className="h-4.5 w-4.5 text-primary" />
          Recent Activity Log
        </h4>
      </div>

      <div className="relative pl-6 border-l-2 border-border/30 space-y-6 ml-3">
        {allActivities.map((act, idx) => {
          const Icon = act.icon;
          return (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="relative space-y-1"
            >
              {/* Spine Connector Pin */}
              <div className="absolute -left-[31px] top-0 h-4.5 w-4.5 rounded-full border-2 border-card bg-bg flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-border" />
              </div>

              {/* Title & Date */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h5 className="text-xs font-black text-text-h flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-muted" />
                  {act.title}
                </h5>
                <span className="text-[9px] font-bold text-muted uppercase tracking-wider block">
                  {act.date}
                </span>
              </div>

              {/* Detail notes */}
              <div className="flex items-center justify-between text-xs font-semibold text-muted pt-0.5">
                <span>{act.desc}</span>
                <span className={act.color ? act.color.split(" ")[0] : "text-text-h"}>{act.amt}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { ActivityTimeline };

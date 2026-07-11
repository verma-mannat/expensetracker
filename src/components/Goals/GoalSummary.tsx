import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Plus, Calendar, Compass, Milestone, PiggyBank, History, Trash2 } from "lucide-react";
import { Goal, useGoals } from "../../context/GoalsContext";
import { formatCurrency } from "../../lib/format";
import { useTheme } from "../../context/ThemeContext";
import { getChartTheme } from "../../lib/chartColors";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { toast } from "react-hot-toast";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface GoalSummaryProps {
  goal: Goal;
  onBack: () => void;
}

export default function GoalSummary({ goal, onBack }: GoalSummaryProps) {
  const { theme } = useTheme();
  const ct = getChartTheme(theme);
  const { addFunds, updateGoal } = useGoals();
  const [addAmt, setAddAmt] = useState("");
  const [addNote, setAddNote] = useState("");
  const [isDepositing, setIsDepositing] = useState(false);

  const pct = Math.min((goal.savedAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.savedAmount;
  const isCompleted = goal.savedAmount >= goal.targetAmount;

  // Milestone levels checks
  const milestones = [
    { label: "Quarter Saved", value: 25, isMet: pct >= 25, color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
    { label: "Halfway Point", value: 50, isMet: pct >= 50, color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
    { label: "Three Quarters", value: 75, isMet: pct >= 75, color: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" },
    { label: "Goal Unlocked", value: 100, isMet: pct >= 100, color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  ];

  // Pace recommendations
  const smartSuggestions = [
    { text: "Increase monthly savings by ₹1,500 to hit this milestone 14 days earlier.", val: pct < 100 },
    { text: "You can complete this goal 2 months ahead of schedule based on this cycle's rate.", val: pct >= 50 && pct < 100 },
    { text: "Current savings pace is excellent. Avoid big variable retail buys.", val: pct >= 75 && pct < 100 },
    { text: "Stay away from high shopping categories to maintain current reserve rates.", val: pct < 50 },
    { text: "Goal Completed successfully! Capital is ready for use.", val: isCompleted },
  ];

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(addAmt);
    if (isNaN(val) || val <= 0) return;

    addFunds(goal.id, val, addNote.trim() || undefined);
    setAddAmt("");
    setAddNote("");
    setIsDepositing(false);
    toast.success(`Deposited ${formatCurrency(val)} to ${goal.name}!`);
  };

  const handleDeleteContribution = (cid: string, amount: number) => {
    // Revert savings
    const nextSaved = Math.max(0, goal.savedAmount - amount);
    const nextContributions = goal.contributions.filter((c) => c.id !== cid);
    updateGoal(goal.id, {
      savedAmount: nextSaved,
      contributions: nextContributions,
    });
    toast.success("Contribution record cleared");
  };

  // Line Chart projection path
  const labels = ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5"];
  const currentSavedState = goal.savedAmount;
  const projectedStep = Math.max(0, remaining / 4);

  const chartData = {
    labels,
    datasets: [
      {
        fill: true,
        label: "Savings growth",
        data: [
          currentSavedState,
          Math.min(currentSavedState + projectedStep, goal.targetAmount),
          Math.min(currentSavedState + projectedStep * 2, goal.targetAmount),
          Math.min(currentSavedState + projectedStep * 3, goal.targetAmount),
          goal.targetAmount,
        ],
        borderColor: goal.color,
        backgroundColor: `${goal.color}05`,
        tension: 0.35,
        borderWidth: 2,
        pointBackgroundColor: goal.color,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: ct.tick, font: { size: 9 } } },
      y: { grid: { color: ct.grid }, ticks: { color: ct.tick, font: { size: 9 } } },
    },
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header action */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/45 px-4 py-2 text-xs font-semibold text-text hover:bg-black/5 cursor-pointer transition-colors"
        type="button"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Goals Dashboard
      </button>

      {/* Main layout splitting column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Progress circle + summaries card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Card Progress */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col items-center justify-between text-center min-h-[350px]">
            <div className="space-y-1 w-full">
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">
                {goal.category}
              </span>
              <h3 className="font-extrabold text-text-h text-lg truncate">
                {goal.name}
              </h3>
            </div>

            {/* Circular completion Ring */}
            <div className="relative flex items-center justify-center h-40 w-40 select-none my-6">
              <svg className="transform -rotate-90 w-full h-full">
                <circle cx="80" cy="80" r="60" className="stroke-bg fill-none" strokeWidth="8" />
                <circle
                  cx="80"
                  cy="80"
                  r="60"
                  className="fill-none transition-all duration-700"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 60}
                  strokeDashoffset={2 * Math.PI * 60 - (pct / 100) * 2 * Math.PI * 60}
                  stroke={goal.color}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black text-text-h">{Math.round(pct)}%</span>
                <span className="text-[9px] font-bold text-muted uppercase">Unlocked</span>
              </div>
            </div>

            <div className="w-full space-y-2 text-xs font-semibold text-muted">
              <div className="flex justify-between border-b border-border/20 pb-2">
                <span>Saved Balance:</span>
                <span className="text-text-h font-bold">{formatCurrency(goal.savedAmount)}</span>
              </div>
              <div className="flex justify-between border-b border-border/20 pb-2">
                <span>Target Target:</span>
                <span className="text-text-h font-bold">{formatCurrency(goal.targetAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Remaining deficit:</span>
                <span className="text-text-h font-bold">{formatCurrency(remaining > 0 ? remaining : 0)}</span>
              </div>
            </div>
          </div>

          {/* Quick Action Deposit Fund card */}
          {!isCompleted && (
            <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
              <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
                <PiggyBank className="h-4.5 w-4.5 text-primary" />
                Fund savings goal
              </h4>

              <form onSubmit={handleDeposit} className="space-y-3">
                <div>
                  <input
                    type="number"
                    required
                    min="1"
                    max={remaining}
                    value={addAmt}
                    onChange={(e) => setAddAmt(e.target.value)}
                    placeholder="Enter deposit amount ($)"
                    className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={addNote}
                    onChange={(e) => setAddNote(e.target.value)}
                    placeholder="Notes (optional)"
                    className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-inner bg-primary py-2 text-xs font-bold text-white shadow-card hover:opacity-90 active:scale-98 transition-all"
                >
                  Confirm Deposit
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right Column: Historical timeline contributions + predictions chart */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Chart projection */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4 flex-1">
            <div>
              <h4 className="text-sm font-bold text-text-h">Projected savings growth timeline</h4>
              <p className="text-[10px] text-muted">Estimated pacing model targeting the completion target</p>
            </div>
            <div className="h-[200px] w-full flex items-center justify-center pt-2">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Milestones status */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Milestone className="h-4.5 w-4.5 text-primary" />
              Goal Milestones Progress
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {milestones.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-inner border p-3 flex flex-col items-center justify-center text-center space-y-1.5 ${
                    m.isMet ? m.color : "bg-bg/40 border-border/20 text-muted opacity-50"
                  }`}
                >
                  <span className="text-xs font-bold">{m.label}</span>
                  <span className="text-[10px] font-black uppercase tracking-tight">{m.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Smart suggestion tips cards */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="h-4.5 w-4.5 text-primary" />
              Smart goal suggestions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {smartSuggestions.map(
                (s, idx) =>
                  s.val && (
                    <div
                      key={idx}
                      className="rounded-inner bg-bg/50 border border-border/40 p-4 text-xs font-semibold text-text-h leading-relaxed"
                    >
                      💡 {s.text}
                    </div>
                  )
              )}
            </div>
          </div>

          {/* Deposit contributions history list */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5 border-b border-border/20 pb-3">
              <History className="h-4.5 w-4.5 text-primary" />
              Savings Deposit History
            </h4>

            {goal.contributions.length === 0 ? (
              <div className="text-center py-6 text-xs text-muted font-semibold">
                No deposit history logged yet.
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {goal.contributions.map((con) => (
                  <div
                    key={con.id}
                    className="flex items-center justify-between p-3.5 rounded-inner bg-bg/50 border border-border/30 text-xs font-semibold group/item"
                  >
                    <div className="leading-tight space-y-0.5">
                      <div className="text-text-h font-extrabold">{con.notes || "Deposit Fund"}</div>
                      <div className="text-[10px] text-muted">{con.date}</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-positive font-black">+{formatCurrency(con.amount)}</span>
                      <button
                        onClick={() => handleDeleteContribution(con.id, con.amount)}
                        className="rounded-full p-1 text-muted hover:bg-negative/10 hover:text-negative cursor-pointer transition-colors"
                        title="Delete deposit record"
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export { GoalSummary };

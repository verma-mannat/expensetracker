import React from "react";
import { motion } from "motion/react";
import {
  Trophy,
  Award,
  Flame,
  Sparkles,
  PiggyBank,
  CheckCircle2,
  TrendingUp,
  Wallet,
  ShieldCheck,
  Zap,
  CalendarCheck,
} from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import XPBar from "../../components/Achievements/XPBar";
import StreakCard from "../../components/Achievements/StreakCard";
import AchievementCard, { Achievement } from "../../components/Achievements/AchievementCard";
import RewardTimeline from "../../components/Achievements/RewardTimeline";
import AnimatedNumber from "../../components/AnimatedNumber";

const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: "ach-1",
    title: "First Transaction Logged",
    desc: "Log your first inflow or outflow record on the dashboard.",
    unlockDate: "2026-07-01",
    progress: 100,
    isUnlocked: true,
    xpReward: 100,
    icon: CheckCircle2,
    badgeColor: "#3b82f6", // Blue
  },
  {
    id: "ach-2",
    title: "Capital Accumulator",
    desc: "Accumulate total savings of ₹10,000 or more across balances.",
    unlockDate: "2026-07-02",
    progress: 100,
    isUnlocked: true,
    xpReward: 250,
    icon: PiggyBank,
    badgeColor: "#10b981", // Emerald
  },
  {
    id: "ach-3",
    title: "Under-Budget Milestone",
    desc: "Keep variable categories under defined budget target limits.",
    unlockDate: "2026-07-10",
    progress: 100,
    isUnlocked: true,
    xpReward: 300,
    icon: ShieldCheck,
    badgeColor: "#a855f7", // Purple
  },
  {
    id: "ach-4",
    title: "7-Day Logging Streak",
    desc: "Log variable spending for 7 consecutive days on track.",
    unlockDate: "2026-07-07",
    progress: 100,
    isUnlocked: true,
    xpReward: 200,
    icon: Flame,
    badgeColor: "#f97316", // Orange
  },
  {
    id: "ach-5",
    title: "30-Day Logging Streak",
    desc: "Keep records updated daily for a full calendar month.",
    progress: 33, // 10 days out of 30
    isUnlocked: false,
    xpReward: 500,
    icon: CalendarCheck,
    badgeColor: "#ef4444", // Red
  },
  {
    id: "ach-6",
    title: "Frictional Zero-Spend Day",
    desc: "Maintain a full calendar day with zero logged outflows.",
    unlockDate: "2026-07-09",
    progress: 100,
    isUnlocked: true,
    xpReward: 150,
    icon: Zap,
    badgeColor: "#06b6d4", // Cyan
  },
  {
    id: "ach-7",
    title: "Operational Budget Master",
    desc: "Maintain clean limits across all categories for 3 cycles.",
    progress: 66,
    isUnlocked: false,
    xpReward: 400,
    icon: Wallet,
    badgeColor: "#eab308", // Yellow
  },
  {
    id: "ach-8",
    title: "Goal Completion Unlocked",
    desc: "Hit target funding on any single financial goal milestone.",
    unlockDate: "2026-06-25",
    progress: 100,
    isUnlocked: true,
    xpReward: 300,
    icon: Trophy,
    badgeColor: "#ec4899", // Pink
  },
  {
    id: "ach-9",
    title: "Smart Surplus Saver",
    desc: "Maintain a savings rate of 40% or more for two cycles.",
    progress: 50,
    isUnlocked: false,
    xpReward: 200,
    icon: TrendingUp,
    badgeColor: "#14b8a6", // Teal
  },
  {
    id: "ach-10",
    title: "Professional Wealth Planner",
    desc: "Achieve Level 5 to unlock professional tier badges.",
    progress: 60,
    isUnlocked: false,
    xpReward: 600,
    icon: Award,
    badgeColor: "#6366f1", // Violet
  },
];

export default function Achievements() {
  const { transactions } = useTransactions();

  // Dynamic values based on transaction data
  const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalSaved = totalIncome - totalExpense;

  const unlockedCount = ACHIEVEMENTS_DATA.filter((a) => a.isUnlocked).length;
  const totalXP = ACHIEVEMENTS_DATA.filter((a) => a.isUnlocked).reduce((s, a) => s + a.xpReward, 0);

  const topCards = [
    { title: "Achievements Unlocked", value: unlockedCount, suffix: ` / ${ACHIEVEMENTS_DATA.length}`, icon: Trophy, color: "text-amber-500" },
    { title: "Current XP Level", value: 3, suffix: " (Planner)", icon: Award, color: "text-primary" },
    { title: "Active Logging Streak", value: 5, suffix: " days", icon: Flame, color: "text-orange-500" },
    { title: "Accumulated XP Points", value: totalXP, suffix: " XP", icon: Sparkles, color: "text-purple-500" },
    { title: "Aggregated Savings", value: totalSaved, suffix: "", icon: PiggyBank, color: "text-emerald-500", isCurrency: true },
    { title: "Budget Success Rate", value: 92, suffix: "%", icon: ShieldCheck, color: "text-cyan-500" },
  ];

  const unlockedList = [...ACHIEVEMENTS_DATA]
    .filter((a) => a.isUnlocked)
    .sort((a, b) => new Date(b.unlockDate || "").getTime() - new Date(a.unlockDate || "").getTime());

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8 text-left">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-h">
          Gamified Achievement Hub
        </h1>
        <p className="mt-1 text-sm text-muted">
          Track streaks, accumulate level XP points, and complete challenges to optimize your financial habits.
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {topSummaryCardsMapped(topCards)}
      </div>

      {/* XP Progress Bar indicator */}
      <XPBar currentXP={totalXP} level={3} levelTitle="Planner" xpNeeded={3000} />

      {/* Streak Details cards row */}
      <StreakCard currentStreak={5} longestStreak={14} noSpendDays={3} monthlyStreak={78} />

      {/* Split grid layout: Left for Achievements Grid, Right for Unlock timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Achievement Grid list */}
        <div className="lg:col-span-8 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-text-h">Finance Challenges</h3>
            <p className="text-xs text-muted font-medium">Complete daily and weekly goals to unlock premium status badges</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <AchievementCard key={ach.id} achievement={ach} />
            ))}
          </div>
        </div>

        {/* Right Column: Unlock Timeline */}
        <div className="lg:col-span-4">
          <RewardTimeline unlockedAchievements={unlockedList} />
        </div>
      </div>
    </div>
  );
}

function topSummaryCardsMapped(cards: any[]) {
  return cards.map((card, idx) => {
    const Icon = card.icon;
    return (
      <motion.div
        key={card.title}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: idx * 0.04 }}
        whileHover={{ y: -4 }}
        className="rounded-card border border-border/40 bg-card/45 p-5 shadow-card backdrop-blur-md flex flex-col justify-between h-[150px] cursor-default"
      >
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block truncate">
              {card.title}
            </span>
            <p className="mt-2 text-xl font-black text-text-h tracking-tight leading-tight">
              {card.isCurrency ? (
                <AnimatedNumber value={card.value} format={formatCurrency} />
              ) : (
                <>
                  <AnimatedNumber value={card.value} />
                  <span className="text-xs font-semibold text-muted">{card.suffix}</span>
                </>
              )}
            </p>
          </div>
          <Icon className={`h-5 w-5 shrink-0 ${card.color}`} />
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border/20 pt-2 text-[10px] font-bold text-muted">
          <span>Habit Reward Active</span>
        </div>
      </motion.div>
    );
  });
}
export { Achievements };

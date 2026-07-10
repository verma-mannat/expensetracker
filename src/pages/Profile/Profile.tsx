import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sliders, Sun, ShieldAlert, Award, FileSpreadsheet, Sparkles, BarChart2 } from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { useGoals } from "../../context/GoalsContext";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency } from "../../lib/format";
import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileStats from "../../components/Profile/ProfileStats";
import AccountInfo from "../../components/Profile/AccountInfo";
import ProfileSettings, { SettingsData } from "../../components/Profile/ProfileSettings";
import ActivityTimeline from "../../components/Profile/ActivityTimeline";
import QuickActions from "../../components/Profile/QuickActions";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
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
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const INITIAL_SETTINGS: SettingsData = {
  theme: "dark",
  currency: "INR",
  language: "English",
  notifications: true,
  autoExport: false,
};

export default function Profile() {
  const { transactions } = useTransactions();
  const { goals } = useGoals();
  const { user } = useAuth();

  const [settings, setSettings] = useState<SettingsData>(() => {
    const saved = localStorage.getItem("finwise_profile_settings");
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || "Vikas Mann");
  const [profileEmail, setProfileEmail] = useState(user?.email || "vikas.mann@gmail.com");

  const handleSettingChange = (key: keyof SettingsData, val: any) => {
    const nextSettings = { ...settings, [key]: val };
    setSettings(nextSettings);
    localStorage.setItem("finwise_profile_settings", JSON.stringify(nextSettings));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success("Profile parameters successfully saved!");
  };

  // Stats calculators
  const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalSavings = totalIncome - totalExpense;
  const completedGoals = goals.filter((g) => g.savedAmount >= g.targetAmount).length;
  const achievementsCount = 6; // Mock level
  const totalTxs = transactions.length;

  // Chart placeholders data
  const savingsChartData = {
    labels: ["Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        fill: true,
        label: "Savings rate",
        data: [1500, 2200, 3100, 3200, totalSavings > 0 ? totalSavings : 2500],
        borderColor: "rgba(34, 197, 94, 0.85)", // Green
        backgroundColor: "rgba(34, 197, 94, 0.05)",
        tension: 0.35,
      },
    ],
  };

  const expenseChartData = {
    labels: ["Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        fill: true,
        label: "Expense flow",
        data: [3500, 4200, 2800, 2800, totalExpense],
        borderColor: "rgba(239, 68, 68, 0.85)", // Red
        backgroundColor: "rgba(239, 68, 68, 0.05)",
        tension: 0.35,
      },
    ],
  };

  const goalBarData = {
    labels: ["Laptop", "Reserves", "Travel", "Studies"],
    datasets: [
      {
        label: "Saved",
        data: [40000, 85000, 50000, 125000],
        backgroundColor: "rgba(79, 70, 229, 0.85)", // Indigo
        borderRadius: 4,
      },
      {
        label: "Target",
        data: [80000, 100000, 250000, 500000],
        backgroundColor: "rgba(255, 255, 255, 0.08)",
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#9ca3af", font: { size: 9 } } },
      y: { grid: { color: "rgba(229, 228, 231, 0.04)" }, ticks: { color: "#9ca3af", font: { size: 9 } } },
    },
  };

  const handleLogout = () => {
    toast.error("Logout event triggered (mock session end)");
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8 text-left">
      {/* Header title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text-h">
          Personal Profile Hub
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage currency settings, view accomplishments streaks, and audit account parameters.
        </p>
      </div>

      {/* Profile Header */}
      <ProfileHeader
        name={profileName}
        email={profileEmail}
        role="Capital Manager"
        level={3}
        levelTitle="Planner"
        healthScore={88}
        onEditClick={() => setIsEditing(true)}
      />

      {/* Personal statistics row */}
      <ProfileStats
        income={totalIncome}
        expense={totalExpense}
        savings={totalSavings}
        goalsCount={completedGoals}
        achievementsCount={achievementsCount}
        txCount={totalTxs}
        successRate={92}
      />

      {/* Account actions & editable modal overlay */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditing(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm z-10 rounded-card border border-border/40 bg-card/85 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-border/20 pb-3 mb-4">
                <h4 className="font-bold text-text-h text-sm">Edit Profile Parameters</h4>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-muted hover:text-text"
                  type="button"
                >
                  <Sun className="h-5 w-5 rotate-45" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-border/10">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-inner border border-border px-4 py-1.5 text-xs font-semibold text-text hover:bg-black/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-inner bg-primary px-5 py-1.5 text-xs font-bold text-white hover:opacity-90 active:scale-98"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Grid: Left for Account details + settings, Right for activity timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Account Details + Settings */}
        <div className="lg:col-span-8 space-y-6">
          <AccountInfo
            name={profileName}
            email={profileEmail}
            phone="+91 98765 43210"
            country="India"
            currency="INR (₹)"
            language="English (US)"
          />

          <ProfileSettings
            settings={settings}
            onSettingChange={handleSettingChange}
          />
        </div>

        {/* Right Column: Activity Timeline */}
        <div className="lg:col-span-4">
          <ActivityTimeline />
        </div>
      </div>

      {/* Visual Performance Charts grid */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-text-h flex items-center gap-1.5">
            <BarChart2 className="h-5 w-5 text-primary" />
            Financial Performance forecast charts
          </h3>
          <p className="text-xs text-muted font-medium">Visualization paces reflecting active balances</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Monthly Savings line */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[250px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider block">Monthly Net Savings ($)</h4>
            <div className="h-[160px] w-full mt-2">
              <Line data={savingsChartData} options={chartOptions} />
            </div>
          </div>

          {/* Expense Trend area */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[250px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider block">Expense outflow rate trends ($)</h4>
            <div className="h-[160px] w-full mt-2">
              <Line data={expenseChartData} options={chartOptions} />
            </div>
          </div>

          {/* Goals progress */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[250px] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider block">Goals completed targets vs actual ($)</h4>
            <div className="h-[160px] w-full mt-2">
              <Bar data={goalBarData} options={chartOptions} />
            </div>
          </div>

        </div>
      </div>

      {/* Quick Session Actions footer */}
      <QuickActions
        onEditClick={() => setIsEditing(true)}
        onLogoutClick={handleLogout}
      />
    </div>
  );
}
export { Profile };

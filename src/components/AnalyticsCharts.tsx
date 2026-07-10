import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { useTransactions } from "../context/TransactionsContext";
import { motion } from "motion/react";
import { CATEGORY_METADATA } from "./TransactionTable";

// Register Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function AnalyticsCharts() {
  const { transactions } = useTransactions();

  // 1. Group transaction calculations
  // Get dynamic July figures from context
  let julyIncome = 0;
  let julyExpense = 0;

  const categorySpent: Record<string, number> = {};
  const weeklyExpense = [0, 0, 0, 0, 0]; // Weeks 1 to 5 of July

  transactions.forEach((tx) => {
    const isJuly = tx.date.startsWith("2026-07");
    
    if (tx.type === "income") {
      if (isJuly) julyIncome += tx.amount;
    } else {
      if (isJuly) julyExpense += tx.amount;
      
      // Category Breakdown (all time or current month, let's aggregate all for maximum visualization)
      categorySpent[tx.category] = (categorySpent[tx.category] || 0) + tx.amount;

      // Weekly July spending trend
      if (isJuly) {
        const day = parseInt(tx.date.split("-")[2], 10);
        if (day >= 1 && day <= 7) weeklyExpense[0] += tx.amount;
        else if (day >= 8 && day <= 14) weeklyExpense[1] += tx.amount;
        else if (day >= 15 && day <= 21) weeklyExpense[2] += tx.amount;
        else if (day >= 22 && day <= 28) weeklyExpense[3] += tx.amount;
        else if (day >= 29 && day <= 31) weeklyExpense[4] += tx.amount;
      }
    }
  });

  // 2. Chart Configurations & Colors
  // Base configuration options that listen to dark/light CSS theme variables
  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#9ca3af", // Fallback color, overridden dynamically by CSS vars if possible
          font: {
            family: "Inter, system-ui, sans-serif",
            size: 11,
            weight: 600 as const,
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(31, 32, 40, 0.95)",
        titleColor: "#f3f4f6",
        bodyColor: "#f3f4f6",
        borderColor: "rgba(229, 228, 231, 0.15)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        titleFont: { family: "Inter, sans-serif", weight: 700 as const },
        bodyFont: { family: "Inter, sans-serif" },
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(229, 228, 231, 0.05)",
        },
        ticks: {
          color: "#9ca3af",
          font: { family: "Inter, sans-serif", size: 10 },
        },
      },
      y: {
        grid: {
          color: "rgba(229, 228, 231, 0.05)",
        },
        ticks: {
          color: "#9ca3af",
          font: { family: "Inter, sans-serif", size: 10 },
        },
      },
    },
  };

  // --- Monthly Expense Bar Chart ---
  // Compares Feb - Jul. Past months are static dummy values, Jul is dynamic.
  const barChartData = {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Expenses ($)",
        data: [2100, 1850, 2400, 1980, 2250, Math.round(julyExpense)],
        backgroundColor: "rgba(192, 132, 252, 0.75)",
        borderColor: "rgba(192, 132, 252, 1)",
        borderWidth: 1.5,
        borderRadius: 8,
        hoverBackgroundColor: "rgba(192, 132, 252, 0.95)",
      },
    ],
  };

  const barChartOptions = {
    ...baseOptions,
    plugins: {
      ...baseOptions.plugins,
      legend: { display: false },
    },
  };

  // --- Income vs Expense Line Chart ---
  // Overlapping line curves comparing Feb - Jul.
  const lineChartData = {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        fill: true,
        label: "Income",
        data: [4500, 4500, 4800, 5200, 5000, Math.round(julyIncome)],
        borderColor: "rgba(34, 197, 94, 0.8)",
        backgroundColor: "rgba(34, 197, 94, 0.08)",
        tension: 0.4,
        pointBackgroundColor: "rgba(34, 197, 94, 1)",
        pointHoverRadius: 6,
      },
      {
        fill: true,
        label: "Expense",
        data: [2100, 1850, 2400, 1980, 2250, Math.round(julyExpense)],
        borderColor: "rgba(239, 68, 68, 0.8)",
        backgroundColor: "rgba(239, 68, 68, 0.08)",
        tension: 0.4,
        pointBackgroundColor: "rgba(239, 68, 68, 1)",
        pointHoverRadius: 6,
      },
    ],
  };

  // --- Category Pie/Doughnut Chart ---
  const pieCategories = Object.keys(categorySpent).filter((cat) => categorySpent[cat] > 0);
  const pieDataValues = pieCategories.map((cat) => Math.round(categorySpent[cat]));
  const pieColors = pieCategories.map((cat) => {
    // Map tailwind classes to hex colors for canvas rendering
    switch (cat) {
      case "Food": return "#f97316";
      case "Transport": return "#3b82f6";
      case "Rent": return "#f43f5e";
      case "Entertainment": return "#a855f7";
      case "Education": return "#10b981";
      case "Software": return "#6366f1";
      case "Health": return "#ec4899";
      case "Shopping": return "#14b8a6";
      case "Gifts": return "#ef4444";
      case "Salary": return "#22c55e";
      case "Investments": return "#06b6d4";
      case "Utilities": return "#eab308";
      default: return "#9ca3af";
    }
  });

  const pieChartData = {
    labels: pieCategories,
    datasets: [
      {
        data: pieDataValues.length > 0 ? pieDataValues : [1],
        backgroundColor: pieColors.length > 0 ? pieColors : ["rgba(156, 163, 175, 0.2)"],
        borderColor: "rgba(30, 32, 40, 0.6)",
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const pieChartOptions = {
    ...baseOptions,
    cutout: "70%",
    plugins: {
      ...baseOptions.plugins,
      legend: {
        position: "right" as const,
        labels: {
          color: "#9ca3af",
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
          font: { family: "Inter, sans-serif", size: 11 },
        },
      },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  // --- Weekly Spending Trend Chart ---
  const weeklyChartData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Weekly Spend ($)",
        data: weeklyExpense.map((val) => Math.round(val)),
        borderColor: "rgba(170, 59, 255, 0.85)",
        backgroundColor: "rgba(170, 59, 255, 0.1)",
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointBackgroundColor: "rgba(170, 59, 255, 1)",
        pointHoverRadius: 6,
      },
    ],
  };

  const weeklyChartOptions = {
    ...baseOptions,
    plugins: {
      ...baseOptions.plugins,
      legend: { display: false },
    },
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Monthly Expense Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[340px] flex flex-col justify-between"
      >
        <div>
          <h3 className="font-bold text-text-h">Monthly Expenses</h3>
          <p className="text-xs text-muted">Comparison of overall spending across the last 6 months</p>
        </div>
        <div className="h-[230px] w-full mt-4">
          <Bar data={barChartData} options={barChartOptions} />
        </div>
      </motion.div>

      {/* Income vs Expense Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[340px] flex flex-col justify-between"
      >
        <div>
          <h3 className="font-bold text-text-h">Income vs Expenses</h3>
          <p className="text-xs text-muted">Analysis of money in versus money out over time</p>
        </div>
        <div className="h-[230px] w-full mt-4">
          <Line data={lineChartData} options={baseOptions} />
        </div>
      </motion.div>

      {/* Category pie chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[340px] flex flex-col justify-between"
      >
        <div>
          <h3 className="font-bold text-text-h">Category Spending Share</h3>
          <p className="text-xs text-muted">Proportion of expenditures distributed across classifications</p>
        </div>
        <div className="h-[230px] w-full mt-4 flex items-center justify-center">
          {pieDataValues.length > 0 ? (
            <Doughnut data={pieChartData} options={pieChartOptions} />
          ) : (
            <div className="text-sm font-semibold text-muted">No expenses logged yet</div>
          )}
        </div>
      </motion.div>

      {/* Weekly trend chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[340px] flex flex-col justify-between"
      >
        <div>
          <h3 className="font-bold text-text-h">Weekly July Spending Trend</h3>
          <p className="text-xs text-muted">Daily aggregated expense activity breakdown for this month</p>
        </div>
        <div className="h-[230px] w-full mt-4">
          <Line data={weeklyChartData} options={weeklyChartOptions} />
        </div>
      </motion.div>
    </div>
  );
}

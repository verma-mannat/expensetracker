import React from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { useTransactions } from "../../context/TransactionsContext";
import { motion } from "motion/react";
import { CATEGORIES } from "../Budget/CategoryBudget";

export default function ChartContainer() {
  const { transactions } = useTransactions();

  // 1. Group transaction calculations
  let julyIncome = 0;
  let julyExpense = 0;

  const categorySpent: Record<string, number> = {};
  const weeklyExpense = [0, 0, 0, 0, 0]; // Weeks 1 to 5
  const weeklyIncome = [0, 0, 0, 0, 0];

  transactions.forEach((tx) => {
    const isJuly = tx.date.startsWith("2026-07");
    
    if (tx.type === "income") {
      if (isJuly) julyIncome += tx.amount;

      if (isJuly) {
        const day = parseInt(tx.date.split("-")[2], 10);
        if (day >= 1 && day <= 7) weeklyIncome[0] += tx.amount;
        else if (day >= 8 && day <= 14) weeklyIncome[1] += tx.amount;
        else if (day >= 15 && day <= 21) weeklyIncome[2] += tx.amount;
        else if (day >= 22 && day <= 28) weeklyIncome[3] += tx.amount;
        else if (day >= 29 && day <= 31) weeklyIncome[4] += tx.amount;
      }
    } else {
      if (isJuly) julyExpense += tx.amount;
      
      categorySpent[tx.category] = (categorySpent[tx.category] || 0) + tx.amount;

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

  // Calculate Cumulative Cash Flow paths for July
  const cumulativeIncome = [0, 0, 0, 0, 0];
  const cumulativeExpense = [0, 0, 0, 0, 0];
  let runningInc = 0;
  let runningExp = 0;
  for (let i = 0; i < 5; i++) {
    runningInc += weeklyIncome[i];
    runningExp += weeklyExpense[i];
    cumulativeIncome[i] = runningInc;
    cumulativeExpense[i] = runningExp;
  }

  // Chart configuration base styling
  const baseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#9ca3af",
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
        grid: { color: "rgba(229, 228, 231, 0.04)" },
        ticks: { color: "#9ca3af", font: { family: "Inter, sans-serif", size: 10 } },
      },
      y: {
        grid: { color: "rgba(229, 228, 231, 0.04)" },
        ticks: { color: "#9ca3af", font: { family: "Inter, sans-serif", size: 10 } },
      },
    },
  };

  // 1. Monthly Expense Bar Chart
  const barData = {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Expenses ($)",
        data: [2100, 1850, 2400, 1980, 2250, Math.round(julyExpense)],
        backgroundColor: "rgba(168, 85, 247, 0.75)",
        borderColor: "rgba(168, 85, 247, 1)",
        borderWidth: 1.5,
        borderRadius: 8,
      },
    ],
  };

  // 2. Income vs Expense Line Chart
  const lineData = {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        fill: true,
        label: "Income",
        data: [4500, 4500, 4800, 5200, 5000, Math.round(julyIncome)],
        borderColor: "rgba(34, 197, 94, 0.8)",
        backgroundColor: "rgba(34, 197, 94, 0.04)",
        tension: 0.4,
        pointBackgroundColor: "rgba(34, 197, 94, 1)",
      },
      {
        fill: true,
        label: "Expense",
        data: [2100, 1850, 2400, 1980, 2250, Math.round(julyExpense)],
        borderColor: "rgba(239, 68, 68, 0.8)",
        backgroundColor: "rgba(239, 68, 68, 0.04)",
        tension: 0.4,
        pointBackgroundColor: "rgba(239, 68, 68, 1)",
      },
    ],
  };

  // 3. Category Distribution Pie Chart
  const pieCategories = Object.keys(categorySpent).filter((cat) => categorySpent[cat] > 0);
  const pieDataValues = pieCategories.map((cat) => Math.round(categorySpent[cat]));
  const pieColors = pieCategories.map((cat) => {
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

  const pieData = {
    labels: pieCategories,
    datasets: [
      {
        data: pieDataValues.length > 0 ? pieDataValues : [1],
        backgroundColor: pieColors.length > 0 ? pieColors : ["rgba(156, 163, 175, 0.2)"],
        borderColor: "rgba(30, 32, 40, 0.6)",
        borderWidth: 2,
      },
    ],
  };

  const pieOptions = {
    ...baseOptions,
    cutout: "60%",
    plugins: {
      ...baseOptions.plugins,
      legend: {
        position: "right" as const,
        labels: { color: "#9ca3af", usePointStyle: true, font: { size: 10 } },
      },
    },
    scales: { x: { display: false }, y: { display: false } },
  };

  // 4. Weekly Spending Trend Chart
  const weeklyTrendData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Weekly Outflow ($)",
        data: weeklyExpense,
        borderColor: "rgba(249, 115, 22, 0.85)",
        backgroundColor: "rgba(249, 115, 22, 0.05)",
        fill: true,
        tension: 0.35,
        borderWidth: 2,
        pointBackgroundColor: "rgba(249, 115, 22, 1)",
      },
    ],
  };

  // 5. Cash Flow Area Chart (Cumulative Paths)
  const cashFlowAreaData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        fill: true,
        label: "Cumulative Income",
        data: cumulativeIncome,
        borderColor: "rgba(79, 70, 229, 0.85)",
        backgroundColor: "rgba(79, 70, 229, 0.1)",
        tension: 0.4,
        pointBackgroundColor: "rgba(79, 70, 229, 1)",
      },
      {
        fill: true,
        label: "Cumulative Expense",
        data: cumulativeExpense,
        borderColor: "rgba(236, 72, 153, 0.85)",
        backgroundColor: "rgba(236, 72, 153, 0.1)",
        tension: 0.4,
        pointBackgroundColor: "rgba(236, 72, 153, 1)",
      },
    ],
  };

  // 6. Budget vs Actual Comparison (Group Bar Chart)
  // Filter salary category out of comparison
  const expenseCategories = CATEGORIES.filter((c) => c.type === "expense");
  const compLabels = expenseCategories.map((c) => c.name);
  const budgetValues = expenseCategories.map((c) => c.budget);
  const actualValues = expenseCategories.map((c) => categorySpent[c.name] || 0);

  const budgetVsActualData = {
    labels: compLabels,
    datasets: [
      {
        label: "Budget Target ($)",
        data: budgetValues,
        backgroundColor: "rgba(100, 116, 139, 0.5)",
        borderColor: "rgba(100, 116, 139, 0.8)",
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: "Actual Spent ($)",
        data: actualValues,
        backgroundColor: "rgba(79, 70, 229, 0.85)",
        borderColor: "rgba(79, 70, 229, 1)",
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const groupBarOptions = {
    ...baseOptions,
    plugins: {
      ...baseOptions.plugins,
      legend: { display: true },
    },
  };

  const chartCards = [
    { title: "Monthly Expense Trend", desc: "Outflows comparison over 6 months", element: <Bar data={barData} options={baseOptions} /> },
    { title: "Income vs Expense Overlap", desc: "Inflows and outflows comparison paths", element: <Line data={lineData} options={baseOptions} /> },
    { title: "Expense Category Share", desc: "Outflow distribution percentage share", element: <Doughnut data={pieData} options={pieOptions} /> },
    { title: "Weekly Outflow Rates", desc: "Week-by-week outflows logged this month", element: <Line data={weeklyTrendData} options={baseOptions} /> },
    { title: "Cumulative Cash Flow Area", desc: "Total asset growth and expenditures over time", element: <Line data={cashFlowAreaData} options={baseOptions} /> },
    { title: "Budget vs Actual Spends", desc: "Target category limits vs dynamic logs", element: <Bar data={budgetVsActualData} options={groupBarOptions} /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {chartCards.map((chart, index) => (
        <motion.div
          key={chart.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[340px] flex flex-col justify-between"
        >
          <div>
            <h4 className="font-bold text-text-h text-sm">{chart.title}</h4>
            <p className="text-[10px] text-muted font-semibold uppercase tracking-wider">{chart.desc}</p>
          </div>
          <div className="h-[230px] w-full mt-4 flex items-center justify-center">
            {chart.element}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
export { CATEGORIES };

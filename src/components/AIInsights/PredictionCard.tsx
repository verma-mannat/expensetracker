import React from "react";
import { motion } from "motion/react";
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
import { Target, CalendarDays, Sparkles } from "lucide-react";
import { formatCurrency } from "../../lib/format";
import { useTheme } from "../../context/ThemeContext";
import { getChartTheme } from "../../lib/chartColors";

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

interface PredictionCardProps {
  savings: number;
}

export default function PredictionCard({ savings }: PredictionCardProps) {
  const { theme } = useTheme();
  const ct = getChartTheme(theme);
  // Target Savings Milestone
  const targetSavings = 5000;
  const progressPct = Math.min((savings / targetSavings) * 100, 100);

  // Circular gauge config (R=45, C = 2*PI*R = 282.74)
  const circ = 2 * Math.PI * 45;
  const strokeOffset = circ - (progressPct / 100) * circ;

  // Prediction line graph data (Projected savings growth over next 4 months)
  const projectedData = {
    labels: ["Jul (Now)", "Aug (Proj)", "Sep (Proj)", "Oct (Proj)", "Nov (Proj)"],
    datasets: [
      {
        fill: true,
        label: "Savings Path",
        data: [
          Math.round(savings),
          Math.round(savings + 1500),
          Math.round(savings + 3000),
          Math.round(savings + 4800),
          Math.round(savings + 6500),
        ],
        borderColor: "rgba(168, 85, 247, 0.85)", // Purple
        backgroundColor: "rgba(168, 85, 247, 0.05)",
        tension: 0.35,
        borderWidth: 2,
        pointBackgroundColor: "rgba(168, 85, 247, 1)",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: ct.tick, font: { size: 9 } } },
      y: { grid: { color: ct.grid }, ticks: { color: ct.tick, font: { size: 9 } } },
    },
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-text-h">Savings Goal Prediction</h3>
        <p className="text-xs text-muted">A predictive forecast of your capital accumulation milestones</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Progress Circle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-5 rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col items-center justify-between text-center"
        >
          <div className="flex flex-col items-center">
            <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Target className="h-4.5 w-4.5 text-primary" />
              Goal Threshold
            </h4>

            {/* Circular progress SVG */}
            <div className="relative flex items-center justify-center h-32 w-32">
              <svg className="transform -rotate-90 w-full h-full">
                <circle cx="64" cy="64" r="45" className="stroke-bg fill-none" strokeWidth="8" />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="45"
                  className="stroke-primary fill-none"
                  strokeWidth="8"
                  strokeDasharray={circ}
                  initial={{ strokeDashoffset: circ }}
                  animate={{ strokeDashoffset: strokeOffset }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-text-h">{Math.round(progressPct)}%</span>
                <span className="text-[9px] font-bold text-muted uppercase">Complete</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2 text-xs w-full font-semibold">
            <div className="flex justify-between text-muted">
              <span>Saved:</span>
              <span className="text-text-h font-bold">{formatCurrency(savings)}</span>
            </div>
            <div className="flex justify-between text-muted border-b border-border/20 pb-2">
              <span>Target:</span>
              <span className="text-text-h font-bold">{formatCurrency(targetSavings)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted pt-1 justify-center">
              <CalendarDays className="h-4 w-4 text-primary" />
              <span>Target: July 31, 2026</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Predictive growth line chart */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="md:col-span-7 rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <Sparkles className="h-4.5 w-4.5 text-primary" />
              <h4 className="font-bold text-text-h text-sm">4-Month Growth Path Projection</h4>
            </div>
            <p className="text-[10px] text-muted font-bold uppercase tracking-wider">
              Projected balance accumulation with stable current savings rate
            </p>
          </div>

          <div className="h-[140px] w-full mt-4 flex items-center justify-center">
            <Line data={projectedData} options={chartOptions} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
export { PredictionCard };

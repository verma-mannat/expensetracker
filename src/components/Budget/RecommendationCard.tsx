import React from "react";
import { Lightbulb, ShieldCheck, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface Recommendation {
  id: string;
  icon: any;
  title: string;
  description: string;
  gradient: string;
  type: "warning" | "success" | "info" | "tip";
}

const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "rec-1",
    icon: Lightbulb,
    title: "Reduce Food spending by ₹1,200",
    description: "Your dining out expenditures are currently tracking 24% higher than last month. Consider home-cooked meals.",
    gradient: "from-amber-500 to-orange-500",
    type: "warning",
  },
  {
    id: "rec-2",
    icon: ShieldCheck,
    title: "Entertainment spending is healthy",
    description: "Great job! Your media subscriptions and leisure outflows are securely within the set ₹150 budget ceiling.",
    gradient: "from-emerald-500 to-teal-500",
    type: "success",
  },
  {
    id: "rec-3",
    icon: TrendingUp,
    title: "Shopping increased 15%",
    description: "Outflows on clothes and accessories have spiked recently. Setting a ₹200 weekly cap might help stabilize it.",
    gradient: "from-rose-500 to-pink-500",
    type: "tip",
  },
  {
    id: "rec-4",
    icon: Sparkles,
    title: "Increase savings next month",
    description: "You have a ₹2,438 surplus cash flow. We recommend routing this to Vanguard auto-investments.",
    gradient: "from-indigo-500 to-purple-500",
    type: "info",
  },
];

export default function RecommendationCard() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-text-h">Budget Recommendations</h3>
        <p className="text-xs text-muted">Smart personalized recommendations to optimize your spending profile</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {RECOMMENDATIONS.map((rec, index) => {
          const Icon = rec.icon;
          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[200px] cursor-default"
            >
              {/* Soft background light */}
              <div className={`absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-5 blur-lg bg-gradient-to-br ${rec.gradient}`} />

              <div>
                {/* Header Icon */}
                <div className={`grid h-10 w-10 place-items-center rounded-inner bg-gradient-to-br ${rec.gradient} text-white shadow-md mb-4`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <h4 className="font-bold text-text-h text-sm group-hover:text-primary transition-colors leading-tight">
                  {rec.title}
                </h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {rec.description}
                </p>
              </div>

              {/* Action Indicator */}
              <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { RECOMMENDATIONS };

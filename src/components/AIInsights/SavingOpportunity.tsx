import React from "react";
import { motion } from "motion/react";
import { Coffee, ShoppingBag, Tv, Bus, Flame, ArrowUpRight } from "lucide-react";
import { formatCurrency } from "../../lib/format";

interface Opportunity {
  id: string;
  title: string;
  desc: string;
  icon: any;
  gradient: string;
  savingAmt: number;
}

const OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-1",
    title: "Reduce Food outflows",
    desc: "Limit fine dining and home delivery orders. Cooking at home 3 times more per week yields immediate capital margins.",
    icon: Coffee,
    gradient: "from-orange-500 to-amber-500",
    savingAmt: 1200,
  },
  {
    id: "opp-2",
    title: "Curtail Shopping sprees",
    desc: "Filter non-essential items through a 48-hour cool-off period. Avoid seasonal clearance sales to reduce impulse buying.",
    icon: ShoppingBag,
    gradient: "from-pink-500 to-rose-500",
    savingAmt: 900,
  },
  {
    id: "opp-3",
    title: "Audit digital subscriptions",
    desc: "We detected 2 streaming platforms without usage in 24 days. Suspending these packages recovers cash flows.",
    icon: Tv,
    gradient: "from-red-500 to-rose-600",
    savingAmt: 240,
  },
  {
    id: "opp-4",
    title: "Optimize commute transit",
    desc: "Using subway lines instead of rideshares during work mornings shaves off 40% of standard transport budgets.",
    icon: Bus,
    gradient: "from-blue-500 to-cyan-500",
    savingAmt: 450,
  },
  {
    id: "opp-5",
    title: "Cap impulse buy triggers",
    desc: "Disable credit card auto-fill on retail websites. Removing frictional ease prevents quick click checkouts.",
    icon: Flame,
    gradient: "from-purple-500 to-violet-600",
    savingAmt: 600,
  },
  {
    id: "opp-6",
    title: "Increment savings goal",
    desc: "Route ₹3,000 to your interest vault at start of cycle. Removing cash from checking helps limit flexible spending.",
    icon: ArrowUpRight,
    gradient: "from-emerald-500 to-teal-500",
    savingAmt: 3000,
  },
];

export default function SavingOpportunity() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-text-h">Saving Opportunities</h3>
        <p className="text-xs text-muted">Actionable suggestions to increase monthly liquid reserves</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {OPPORTUNITIES.map((opp, idx) => {
          const Icon = opp.icon;
          return (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col justify-between h-[210px] cursor-default"
            >
              {/* Soft background light */}
              <div className={`absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-5 blur-lg bg-gradient-to-br ${opp.gradient}`} />

              <div>
                {/* Icon row & Savings indicator */}
                <div className="flex items-center justify-between">
                  <div className={`grid h-9 w-9 place-items-center rounded-inner bg-gradient-to-br ${opp.gradient} text-white shadow-sm`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-500/10 rounded-full px-2 py-0.5 border border-emerald-500/10">
                    Saves {formatCurrency(opp.savingAmt)}
                  </span>
                </div>

                {/* Info content */}
                <h4 className="mt-4 font-bold text-text-h text-sm leading-tight">{opp.title}</h4>
                <p className="mt-2 text-xs text-muted leading-relaxed">{opp.desc}</p>
              </div>

              <button
                type="button"
                className="mt-4 text-xs font-bold text-primary flex items-center gap-1 hover:underline self-start bg-transparent border-none cursor-pointer"
              >
                <span>Automate Action</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { SavingOpportunity };

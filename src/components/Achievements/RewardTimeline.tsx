import React from "react";
import { motion } from "motion/react";
import { Award, Clock, Star } from "lucide-react";
import { Achievement } from "./AchievementCard";

interface RewardTimelineProps {
  unlockedAchievements: Achievement[];
}

export default function RewardTimeline({ unlockedAchievements }: RewardTimelineProps) {
  if (unlockedAchievements.length === 0) {
    return (
      <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md text-center py-12">
        <p className="text-xs text-muted font-semibold">No unlocked achievements logged in timeline yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h flex items-center gap-1.5 border-b border-border/20 pb-3 mb-4">
          <Clock className="h-4.5 w-4.5 text-primary" />
          Achievement Unlock Timeline
        </h4>
      </div>

      <div className="relative pl-6 border-l-2 border-border/30 space-y-6 ml-3">
        {unlockedAchievements.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="relative space-y-1.5"
            >
              {/* Timeline Pin Node */}
              <div
                className="absolute -left-[31px] top-0 h-4.5 w-4.5 rounded-full border-2 border-card flex items-center justify-center text-white"
                style={{ backgroundColor: item.badgeColor }}
              >
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>

              {/* Title & Date */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <h5 className="text-xs font-black text-text-h flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" style={{ color: item.badgeColor }} />
                  {item.title}
                </h5>
                <span className="text-[9px] font-bold text-muted uppercase tracking-wider block">
                  {item.unlockDate}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-muted leading-relaxed font-semibold">
                {item.desc}
              </p>

              {/* XP reward status badge */}
              <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[8px] font-black text-emerald-500 uppercase tracking-tight">
                +{item.xpReward} XP Earned
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
export { RewardTimeline };

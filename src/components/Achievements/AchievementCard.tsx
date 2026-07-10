import React from "react";
import { motion } from "motion/react";
import { Trophy, ShieldAlert, CheckCircle2, Lock } from "lucide-react";

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  unlockDate?: string;
  progress: number; // 0 to 100
  isUnlocked: boolean;
  xpReward: number;
  icon: any; // Lucide icon or emoji representation
  badgeColor: string;
}

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  const Icon = achievement.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`relative overflow-hidden rounded-card border p-5 shadow-card backdrop-blur-md flex gap-4 items-start text-left cursor-default transition-all duration-300 ${
        achievement.isUnlocked
          ? "bg-card/45 border-border/40"
          : "bg-card/20 border-border/10 opacity-70"
      }`}
    >
      {/* Unlocked Glow Light Indicator */}
      {achievement.isUnlocked && (
        <div
          className="absolute top-0 bottom-0 left-0 w-1"
          style={{ backgroundColor: achievement.badgeColor }}
        />
      )}

      {/* Badge Avatar Column */}
      <div
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-inner text-white shadow-sm border ${
          achievement.isUnlocked ? "border-white/10" : "bg-bg/40 border-border/10 text-muted"
        }`}
        style={{
          background: achievement.isUnlocked
            ? `linear-gradient(135deg, ${achievement.badgeColor}, ${achievement.badgeColor}aa)`
            : undefined,
        }}
      >
        {achievement.isUnlocked ? (
          <Icon className="h-5.5 w-5.5 text-white" />
        ) : (
          <Lock className="h-5 w-5 text-muted" />
        )}
      </div>

      {/* Info details */}
      <div className="leading-tight space-y-1.5 flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-extrabold text-text-h text-sm truncate">{achievement.title}</h4>
          <span className={`text-[8px] font-black uppercase rounded-full px-2 py-0.5 shrink-0 ${
            achievement.isUnlocked ? "bg-emerald-500/10 text-emerald-500" : "bg-bg/50 text-muted"
          }`}>
            {achievement.isUnlocked ? `+${achievement.xpReward} XP` : "Locked"}
          </span>
        </div>
        
        <p className="text-xs text-muted leading-relaxed">
          {achievement.desc}
        </p>

        {/* Progress Bar (if locked/partially complete) */}
        {!achievement.isUnlocked && (
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-[9px] font-bold text-muted uppercase">
              <span>Goal Progress</span>
              <span>{achievement.progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-bg overflow-hidden">
              <div
                className="h-full rounded-full bg-muted-foreground"
                style={{ width: `${achievement.progress}%`, backgroundColor: achievement.badgeColor }}
              />
            </div>
          </div>
        )}

        {/* Date Row (if unlocked) */}
        {achievement.isUnlocked && achievement.unlockDate && (
          <div className="flex items-center gap-1 text-[9px] font-bold text-emerald-500 pt-1">
            <CheckCircle2 className="h-3 w-3" />
            <span>Unlocked: {achievement.unlockDate}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
export { AchievementCard };

import React from "react";
import { motion } from "motion/react";
import { User, Award, ShieldCheck, Edit3 } from "lucide-react";
import { formatCurrency } from "../../lib/format";

interface ProfileHeaderProps {
  name: string;
  email: string;
  role: string;
  level: number;
  levelTitle: string;
  healthScore: number;
  onEditClick: () => void;
}

export default function ProfileHeader({
  name,
  email,
  role,
  level,
  levelTitle,
  healthScore,
  onEditClick,
}: ProfileHeaderProps) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Circular score configuration (R=40, C=2*PI*R=251.33)
  const circ = 2 * Math.PI * 40;
  const strokeOffset = circ - (healthScore / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left"
    >
      {/* Profile picture / Avatar */}
      <div className="md:col-span-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-violet-500 text-3xl font-black text-white shadow-lg">
          {initials}
          <div className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-bg border border-border/40 text-[9px] font-black uppercase text-emerald-500">
            Lvl {level}
          </div>
        </div>

        <div className="space-y-2 min-w-0">
          <div className="space-y-0.5">
            <h2 className="text-2xl font-black text-text-h tracking-tight">{name}</h2>
            <p className="text-xs text-muted font-medium">{email}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/15 px-3 py-1 text-xs font-bold text-primary">
              <Award className="h-3.5 w-3.5" />
              <span>{levelTitle} Badge</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Member Since 2026</span>
            </span>
          </div>
        </div>
      </div>

      {/* Financial Health Score Circle & edit action */}
      <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row items-center justify-center lg:justify-end gap-6 border-t md:border-t-0 md:border-l border-border/20 pt-6 md:pt-0 md:pl-6 text-center lg:text-left">
        
        {/* Score gauge circle */}
        <div className="relative flex items-center justify-center h-24 w-24 shrink-0 select-none">
          <svg className="transform -rotate-90 w-full h-full">
            <circle cx="48" cy="48" r="40" className="stroke-bg fill-none" strokeWidth="6" />
            <circle
              cx="48"
              cy="48"
              r="40"
              className="fill-none transition-all duration-700"
              strokeWidth="6"
              strokeDasharray={circ}
              strokeDashoffset={strokeOffset}
              stroke="rgba(34, 197, 94, 0.85)" // Emerald
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-xl font-black text-text-h">{healthScore}</span>
            <span className="text-[8px] font-bold text-muted uppercase">Health</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="leading-tight">
            <h4 className="font-extrabold text-sm text-text-h">Financial Health</h4>
            <p className="text-xs text-muted">Capital safety aggregate index</p>
          </div>
          
          <button
            onClick={onEditClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-bg border border-border/60 px-4 py-1.5 text-xs font-bold text-text hover:bg-black/5 hover:text-text cursor-pointer transition-colors"
            type="button"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
export { ProfileHeader };

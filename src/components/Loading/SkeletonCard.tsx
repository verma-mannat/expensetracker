import React from "react";

export default function SkeletonCard() {
  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md animate-pulse space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-2 flex-1 pr-4">
          <div className="h-2.5 w-1/3 rounded bg-muted/30" />
          <div className="h-6 w-2/3 rounded bg-muted/40" />
        </div>
        <div className="h-8 w-8 rounded-inner bg-muted/30 shrink-0" />
      </div>
      <div className="h-2 w-full rounded bg-muted/20 pt-1" />
    </div>
  );
}
export { SkeletonCard };

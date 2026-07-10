import React from "react";

export default function ChartSkeleton() {
  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md animate-pulse space-y-6">
      <div className="space-y-2">
        <div className="h-4 w-1/4 rounded bg-muted/40" />
        <div className="h-2.5 w-1/2 rounded bg-muted/20" />
      </div>
      <div className="h-[180px] w-full flex items-end justify-between gap-3 pt-2">
        <div className="h-[20%] w-full rounded bg-muted/20" />
        <div className="h-[45%] w-full rounded bg-muted/20" />
        <div className="h-[30%] w-full rounded bg-muted/20" />
        <div className="h-[75%] w-full rounded bg-muted/20" />
        <div className="h-[55%] w-full rounded bg-muted/20" />
        <div className="h-[90%] w-full rounded bg-muted/20" />
        <div className="h-[40%] w-full rounded bg-muted/20" />
      </div>
    </div>
  );
}
export { ChartSkeleton };

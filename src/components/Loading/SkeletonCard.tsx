import React from "react";
import Skeleton from "../ui/Skeleton";

export default function SkeletonCard() {
  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-2 flex-1 pr-4">
          <Skeleton className="h-2.5 w-1/3" />
          <Skeleton className="h-6 w-2/3" />
        </div>
        <Skeleton className="h-8 w-8 rounded-inner shrink-0" />
      </div>
      <Skeleton className="h-2 w-full" />
    </div>
  );
}
export { SkeletonCard };

import React from "react";
import { Loader2 } from "lucide-react";

export default function RouteLoader() {
  return (
    <div className="flex h-[calc(100vh-140px)] w-full items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-3 p-8 rounded-card border border-border/40 bg-card/45 shadow-card backdrop-blur-md">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="text-xs font-bold text-muted uppercase tracking-wider">
          Syncing secure ledger...
        </span>
      </div>
    </div>
  );
}
export { RouteLoader };

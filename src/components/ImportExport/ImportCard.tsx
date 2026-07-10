import React from "react";
import { ShieldCheck, Info, RefreshCw } from "lucide-react";

export default function ImportCard() {
  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4 text-left flex flex-col justify-between min-h-[220px]">
      <div>
        <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5 border-b border-border/20 pb-3 mb-4">
          <Info className="h-4.5 w-4.5 text-primary" />
          CSV File structure guidelines
        </h4>
        <div className="space-y-3.5 text-xs font-semibold text-muted leading-relaxed">
          <p>
            • CSV columns must include: <span className="text-text-h font-bold">merchant, title, category, amount, paymentMethod, type, status, date</span>.
          </p>
          <p>
            • Dates should be encoded in standard <span className="text-text-h font-bold">YYYY-MM-DD</span> format.
          </p>
          <p>
            • Amount values must be positive decimals (outflow vs inflow is determined by the <span className="text-text-h">type</span> flag).
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 pt-3 border-t border-border/10">
        <ShieldCheck className="h-4 w-4" />
        <span>UTF-8 Validation Active</span>
      </div>
    </div>
  );
}
export { ImportCard };

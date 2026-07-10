import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";
import BrandLogo from "./BrandLogo";
import { formatUSD, formatUSDCents } from "../lib/format";
import { useDashboardStats } from "../hooks/useDashboardStats";

const AVATAR_TINTS = ["#6366F1", "#F59E0B", "#22C55E", "#EF4444", "#3B82F6"];

export default function MyCard() {
  const { stats } = useDashboardStats();
  const { holder, balance, teammates, lastTransaction } = stats.card;

  return (
    <div className="rounded-card bg-card p-6 shadow-card">
      <h3 className="font-semibold text-text">My Card</h3>

      {/* balance card */}
      <div className="relative mt-4 overflow-hidden rounded-card bg-primary p-5 text-white">
        <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/5" />
        <div className="pointer-events-none absolute -bottom-16 -left-6 h-36 w-36 rounded-full bg-white/5" />

        <div className="flex items-start justify-between">
          <span className="text-sm text-white/70">{holder}</span>
          <div className="flex gap-1">
            <span className="h-6 w-6 rounded-full bg-white/30" />
            <span className="-ml-3 h-6 w-6 rounded-full bg-white/50" />
          </div>
        </div>

        <p className="mt-6 text-sm text-white/60">Your Balance</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">
          <AnimatedNumber value={balance} format={formatUSD} />
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex -space-x-2">
            {AVATAR_TINTS.slice(0, teammates).map((c, i) => (
              <span
                key={i}
                className="h-7 w-7 rounded-full border-2 border-primary"
                style={{ backgroundColor: c }}
              />
            ))}
            <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-primary bg-white/20 text-[10px] font-semibold">
              +2
            </span>
          </div>
          <span className="font-mono text-sm tracking-widest text-white/70">
            •••• 4291
          </span>
        </div>
      </div>

      {/* last transaction */}
      <div className="mt-4 flex items-center justify-between rounded-inner bg-bg px-4 py-3">
        <div className="flex items-center gap-3">
          <BrandLogo brand={lastTransaction.brand} size={36} />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-text">
              {lastTransaction.name}
            </div>
            <div className="text-xs text-muted">Last transaction</div>
          </div>
        </div>
        <span className="text-sm font-semibold text-text">
          −{formatUSDCents(lastTransaction.amount)}
        </span>
      </div>

      {/* actions */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-inner border border-black/10 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-black/5"
        >
          <ArrowDownLeft className="h-4 w-4" />
          Receive
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-inner bg-primary py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <ArrowUpRight className="h-4 w-4" />
          Send
        </button>
      </div>
    </div>
  );
}

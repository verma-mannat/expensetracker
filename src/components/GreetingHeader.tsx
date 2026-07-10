import { SlidersHorizontal } from "lucide-react";
import { useDashboardStats } from "../hooks/useDashboardStats";

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 18) return "Good Afternoon";
  return "Good Evening";
}

export default function GreetingHeader() {
  const { stats } = useDashboardStats();

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text">
          {greeting()}, {stats.user.name}
        </h1>
        <p className="mt-1 text-sm text-muted">
          Here's what's happening with your money today.
        </p>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-semibold text-text shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filter
      </button>
    </div>
  );
}

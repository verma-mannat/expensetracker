import { Settings, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useDashboardStats } from "../hooks/useDashboardStats";

export default function Navbar() {
  const { stats } = useDashboardStats();
  const { name, role } = stats.user;
  const initials = name.slice(0, 1).toUpperCase();

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between px-8">
      {/* wordmark */}
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold tracking-tight text-text">
          Fin<span className="text-muted">wise</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Settings"
          className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text"
        >
          <Settings className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-negative ring-2 ring-bg" />
        </button>

        {/* user pill */}
        <Link to="/profile" className="flex items-center gap-3 rounded-full bg-card py-1.5 pl-1.5 pr-4 shadow-card hover:bg-black/5 hover:opacity-90 active:scale-98 transition-all">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">
            {initials}
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-text">{name}</div>
            <div className="text-xs text-muted">{role}</div>
          </div>
        </Link>
      </div>
    </header>
  );
}

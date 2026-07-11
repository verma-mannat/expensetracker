import { Settings, Bell, Sun, Moon, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useDashboardStats } from "../hooks/useDashboardStats";
import { useTheme } from "../context/ThemeContext";

interface NavbarProps {
  onMenuClick?: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { stats } = useDashboardStats();
  const { theme, toggleTheme } = useTheme();
  const { name, role } = stats.user;
  const initials = name.slice(0, 1).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center justify-between border-b border-border/50 bg-bg/70 px-4 backdrop-blur-md md:px-8">
      {/* left: hamburger (mobile) + wordmark */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text md:hidden dark:hover:bg-white/10"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-xl font-bold tracking-tight text-text">
          Fin<span className="text-muted">wise</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* animated theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text dark:hover:bg-white/10"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "dark" ? (
              <motion.span
                key="moon"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <Moon className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="sun"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <Sun className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          type="button"
          aria-label="Settings"
          className="hidden h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text sm:grid dark:hover:bg-white/10"
        >
          <Settings className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text dark:hover:bg-white/10"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-negative ring-2 ring-bg" />
        </button>

        {/* user pill — collapses to avatar-only on mobile */}
        <Link to="/profile" className="flex items-center gap-3 rounded-full bg-card p-1.5 shadow-card transition-all hover:opacity-90 active:scale-98 sm:pr-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">
            {initials}
          </div>
          <div className="hidden leading-tight sm:block">
            <div className="text-sm font-semibold text-text">{name}</div>
            <div className="text-xs text-muted">{role}</div>
          </div>
        </Link>
      </div>
    </header>
  );
}

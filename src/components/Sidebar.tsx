import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { navItems, type NavItem } from "../config/nav";

interface SidebarProps {
  /** mobile drawer open state */
  open: boolean;
  onClose: () => void;
}

/** "responsive" = icon-only on md, icon+label on lg (desktop rail).
 *  "expanded"   = always icon+label (mobile drawer). */
type Mode = "responsive" | "expanded";

function itemClass(isActive: boolean, mode: Mode) {
  const base =
    "group flex h-11 items-center gap-3 rounded-full transition-all duration-200";
  const shape =
    mode === "expanded"
      ? "w-full justify-start px-3.5"
      : "w-11 justify-center lg:w-full lg:justify-start lg:px-3.5";
  const state = isActive
    ? "bg-primary text-white shadow-card"
    : "text-muted hover:bg-black/5 hover:text-text dark:hover:bg-white/10";
  return [base, shape, state].join(" ");
}

function labelClass(mode: Mode) {
  return mode === "expanded"
    ? "text-sm font-medium truncate"
    : "hidden lg:inline text-sm font-medium truncate";
}

function SidebarNav({ mode, onNavigate }: { mode: Mode; onNavigate?: () => void }) {
  return (
    <>
      {/* brand mark */}
      <div
        className={[
          "mb-8 flex items-center gap-3",
          mode === "expanded" ? "px-1" : "justify-center lg:justify-start lg:px-1",
        ].join(" ")}
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary">
          <span className="text-lg font-bold text-white">F</span>
        </div>
        <span
          className={[
            "text-lg font-bold tracking-tight text-text",
            mode === "expanded" ? "" : "hidden lg:inline",
          ].join(" ")}
        >
          Fin<span className="text-muted">wise</span>
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5">
        {navItems.map(({ to, label, icon: Icon, end }: NavItem) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            aria-label={label}
            onClick={onNavigate}
            className={({ isActive }) => itemClass(isActive, mode)}
          >
            <Icon className="h-[19px] w-[19px] shrink-0" strokeWidth={2} />
            <span className={labelClass(mode)}>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Desktop / tablet rail: icon-only on md, icon+label on lg. Hidden on mobile. */}
      <aside className="hidden h-screen shrink-0 flex-col border-r border-border/60 bg-card px-3 py-6 md:flex md:w-[76px] lg:w-[240px]">
        <SidebarNav mode="responsive" />
      </aside>

      {/* Mobile drawer + overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-border/60 bg-card px-4 py-6 md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="absolute right-3 top-5 grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-black/5 hover:text-text dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarNav mode="expanded" onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

import { NavLink } from "react-router-dom";
import { navItems } from "../config/nav";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-[76px] shrink-0 flex-col items-center border-r border-black/5 bg-card py-6">
      {/* brand mark */}
      <div className="mb-8 grid h-10 w-10 place-items-center rounded-2xl bg-primary">
        <span className="text-lg font-bold text-white">F</span>
      </div>

      <nav className="flex flex-1 flex-col items-center gap-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              [
                "group grid h-11 w-11 place-items-center rounded-full transition-all duration-200",
                isActive
                  ? "bg-primary text-white shadow-card"
                  : "text-muted hover:bg-black/5 hover:text-text",
              ].join(" ")
            }
          >
            <Icon className="h-[19px] w-[19px]" strokeWidth={2} />
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

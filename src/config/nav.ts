import {
  LayoutGrid,
  ArrowLeftRight,
  CalendarDays,
  FileText,
  Users,
  Wallet,
  Settings,
  Target,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  /** exact match — used for the index route so "/" doesn't stay active everywhere */
  end?: boolean;
}

/** Icon-only sidebar. Labels are used for tooltips / a11y only. */
export const navItems: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/analytics", label: "Team", icon: Users },
  { to: "/budgets", label: "Cards", icon: Wallet },
  { to: "/goals", label: "Goals", icon: Target },
  { to: "/achievements", label: "Achievements", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
];

/**
 * Dashboard data boundary.
 *
 * The ONLY place the dashboard talks to a data source. Returns mock data today;
 * a backend teammate swaps the body of `useDashboardStats` for a real fetch
 * without touching any card — as long as the shapes below stay the same.
 */

export type BrandKey = "spotify" | "netflix" | "apple" | "adobe";

export interface StatCard {
  key: "balance" | "savings" | "income" | "expenses";
  label: string;
  amount: number;
  /** signed % change vs. previous period */
  changePct: number;
}

export interface CashFlowSeries {
  /** shared x-axis tick labels along the bottom */
  xLabels: string[];
  income: number[];
  expense: number[];
  savings: number[];
}

export interface ExpenseSlice {
  label: string;
  /** percentage of total spend (segments should sum to 100) */
  value: number;
  color: string;
}

export interface Bill {
  brand: BrandKey;
  name: string;
  date: string;
  amount: number;
}

export interface DashboardStats {
  user: { name: string; role: string };

  cards: StatCard[];

  cashflow: CashFlowSeries;

  budget: {
    usedPct: number;
    spent: number;
    total: number;
    remaining: number;
  };

  expenses: ExpenseSlice[];

  card: {
    holder: string;
    balance: number;
    teammates: number;
    lastTransaction: { brand: BrandKey; name: string; amount: number };
  };

  bills: Bill[];
}

export interface UseDashboardStatsResult {
  stats: DashboardStats;
  isLoading: boolean;
  error: Error | null;
}

const MOCK_STATS: DashboardStats = {
  user: { name: "Aman", role: "Premium Member" },

  cards: [
    { key: "balance", label: "Current Balance", amount: 82650, changePct: 8.2 },
    { key: "savings", label: "Savings", amount: 24500, changePct: 3.1 },
    { key: "income", label: "Income", amount: 14200, changePct: 5.6 },
    { key: "expenses", label: "Expenses", amount: 7800, changePct: -2.4 },
  ],

  cashflow: {
    xLabels: ["0K", "100K", "200K", "300K", "400K", "500K"],
    income: [12, 26, 22, 40, 48, 62, 80],
    expense: [10, 18, 30, 26, 38, 44, 52],
    savings: [4, 8, 14, 20, 24, 34, 46],
  },

  budget: {
    usedPct: 64,
    spent: 7800,
    total: 10000,
    remaining: 2500,
  },

  expenses: [
    { label: "Housing", value: 34, color: "#1E3A8A" },
    { label: "Food", value: 24, color: "#3B5BDB" },
    { label: "Transport", value: 18, color: "#6366F1" },
    { label: "Shopping", value: 15, color: "#93C5FD" },
    { label: "Other", value: 9, color: "#C7D2FE" },
  ],

  card: {
    holder: "Aman Kumar",
    balance: 82650,
    teammates: 4,
    lastTransaction: { brand: "netflix", name: "Netflix", amount: 15.99 },
  },

  bills: [
    { brand: "spotify", name: "Spotify Premium", date: "Due Jul 12", amount: 9.99 },
    { brand: "netflix", name: "Netflix", date: "Due Jul 15", amount: 15.99 },
    { brand: "apple", name: "Apple iCloud+", date: "Due Jul 18", amount: 2.99 },
    { brand: "adobe", name: "Adobe CC", date: "Due Jul 22", amount: 52.99 },
  ],
};

export function useDashboardStats(): UseDashboardStatsResult {
  return { stats: MOCK_STATS, isLoading: false, error: null };
}

import GreetingHeader from "../../components/GreetingHeader";
import StatCard from "../../components/StatCard";
import CashFlowCard from "../../components/CashFlowCard";
import BudgetOverview from "../../components/BudgetOverview";
import AllExpenses from "../../components/AllExpenses";
import MyCard from "../../components/MyCard";
import UpcomingBills from "../../components/UpcomingBills";
import QuickActions from "../../components/QuickActions";
import { useDashboardStats } from "../../hooks/useDashboardStats";

export default function Dashboard() {
  const { stats } = useDashboardStats();

  return (
    <div className="mx-auto max-w-[1440px]">
      <GreetingHeader />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* CENTER COLUMN */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.cards.map((c) => (
              <StatCard key={c.key} data={c} />
            ))}
          </div>

          <CashFlowCard />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <BudgetOverview />
            <AllExpenses />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">
          <MyCard />
          <UpcomingBills />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}

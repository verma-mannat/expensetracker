import { motion } from "motion/react";
import GreetingHeader from "../../components/GreetingHeader";
import StatCard from "../../components/StatCard";
import CashFlowCard from "../../components/CashFlowCard";
import BudgetOverview from "../../components/BudgetOverview";
import AllExpenses from "../../components/AllExpenses";
import MyCard from "../../components/MyCard";
import UpcomingBills from "../../components/UpcomingBills";
import QuickActions from "../../components/QuickActions";
import { useDashboardStats } from "../../hooks/useDashboardStats";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Dashboard() {
  const { stats } = useDashboardStats();

  return (
    <motion.div
      className="mx-auto max-w-[1440px]"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <GreetingHeader />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        {/* CENTER COLUMN */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.cards.map((c) => (
              <motion.div key={c.key} variants={item}>
                <StatCard data={c} />
              </motion.div>
            ))}
          </div>

          <motion.div variants={item}>
            <CashFlowCard />
          </motion.div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <motion.div variants={item}>
              <BudgetOverview />
            </motion.div>
            <motion.div variants={item}>
              <AllExpenses />
            </motion.div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">
          <motion.div variants={item}>
            <MyCard />
          </motion.div>
          <motion.div variants={item}>
            <UpcomingBills />
          </motion.div>
          <motion.div variants={item}>
            <QuickActions />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

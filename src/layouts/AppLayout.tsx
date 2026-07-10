import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TransactionModal from "../components/TransactionModal";
import { FloatingActionButton } from "../components/QuickActions";

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg text-text">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto px-8 pb-8">
          <Outlet />
        </main>
      </div>

      <TransactionModal />
      <FloatingActionButton />
    </div>
  );
}

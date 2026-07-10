import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { TransactionsProvider } from "./context/TransactionsContext";
import { RemindersProvider } from "./context/RemindersContext";
import { GoalsProvider } from "./context/GoalsContext";
import { Toaster } from "react-hot-toast";
import Auth from "./pages/Auth/Auth";
import RouteLoader from "./components/Loading/RouteLoader";

function AppContent() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0e12]">
        <RouteLoader />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <TransactionsProvider>
      <RemindersProvider>
        <GoalsProvider>
          <RouterProvider router={router} />
        </GoalsProvider>
      </RemindersProvider>
    </TransactionsProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--code-bg)",
            color: "var(--text-h)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            fontSize: "15px",
          },
          duration: 3000,
        }}
      />
    </AuthProvider>
  );
}
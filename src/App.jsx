import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { ThemeProvider } from "./context/ThemeContext";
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
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <RouteLoader />
      </div>
    );
  }

  // AUTH TEMPORARILY DISABLED — allow entering the website without logging in.
  // To re-enable, uncomment the block below.
  // if (!isAuthenticated) {
  //   return <Auth />;
  // }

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
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
        <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "var(--color-card)",
            color: "var(--color-text)",
            border: "1px solid var(--color-border)",
            borderRadius: "16px",
            boxShadow: "var(--app-shadow-card)",
            fontSize: "15px",
          },
          duration: 3000,
          success: { iconTheme: { primary: "var(--color-success)", secondary: "var(--color-card)" } },
          error: { iconTheme: { primary: "var(--color-danger)", secondary: "var(--color-card)" } },
        }}
      />
      </AuthProvider>
    </ThemeProvider>
  );
}
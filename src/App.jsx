import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { TransactionsProvider } from "./context/TransactionsContext";
import { RemindersProvider } from "./context/RemindersContext";
import { GoalsProvider } from "./context/GoalsContext";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <TransactionsProvider>
      <RemindersProvider>
        <GoalsProvider>
          <RouterProvider router={router} />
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
        </GoalsProvider>
      </RemindersProvider>
    </TransactionsProvider>
  );
}
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { toast } from "react-hot-toast";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
  merchant: string;
  paymentMethod: string;
  notes: string;
  status: "Completed" | "Pending" | "Failed";
}

interface TransactionsContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  isModalOpen: boolean;
  modalType: "income" | "expense";
  editingTransaction: Transaction | null;
  openAddModal: (type: "income" | "expense") => void;
  openEditModal: (transaction: Transaction) => void;
  closeModal: () => void;
  isLoading?: boolean;
}

const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    merchant: "Netflix",
    title: "Premium Subscription",
    amount: 15.99,
    type: "expense",
    category: "Entertainment",
    date: "2026-07-08",
    paymentMethod: "Credit Card",
    status: "Completed",
    notes: "Shared family plan",
  },
  {
    id: "tx-2",
    merchant: "Uber",
    title: "Ride to Office",
    amount: 24.50,
    type: "expense",
    category: "Transport",
    date: "2026-07-09",
    paymentMethod: "Apple Pay",
    status: "Completed",
    notes: "Rainy morning commute",
  },
  {
    id: "tx-3",
    merchant: "Whole Foods",
    title: "Weekly Groceries",
    amount: 142.30,
    type: "expense",
    category: "Food",
    date: "2026-07-07",
    paymentMethod: "Debit Card",
    status: "Completed",
    notes: "Organic veggies and snacks",
  },
  {
    id: "tx-4",
    merchant: "Acme Corp",
    title: "Monthly Salary",
    amount: 5000.00,
    type: "income",
    category: "Salary",
    date: "2026-07-01",
    paymentMethod: "Bank Transfer",
    status: "Completed",
    notes: "Full-time position",
  },
  {
    id: "tx-5",
    merchant: "Vanguard",
    title: "Index Fund Auto-Invest",
    amount: 500.00,
    type: "expense",
    category: "Investments",
    date: "2026-07-02",
    paymentMethod: "Bank Transfer",
    status: "Completed",
    notes: "S&P 500 monthly deposit",
  },
  {
    id: "tx-6",
    merchant: "AWS",
    title: "Cloud Server Hosting",
    amount: 48.90,
    type: "expense",
    category: "Software",
    date: "2026-07-05",
    paymentMethod: "Credit Card",
    status: "Completed",
    notes: "Side project server costs",
  },
  {
    id: "tx-7",
    merchant: "Starbucks",
    title: "Coffee & Pastry",
    amount: 8.75,
    type: "expense",
    category: "Food",
    date: "2026-07-10",
    paymentMethod: "Apple Pay",
    status: "Completed",
    notes: "Espresso with chocolate croissant",
  },
  {
    id: "tx-8",
    merchant: "Landlord Inc",
    title: "Apartment Rent",
    amount: 1200.00,
    type: "expense",
    category: "Rent",
    date: "2026-07-01",
    paymentMethod: "Bank Transfer",
    status: "Completed",
    notes: "July rent",
  },
  {
    id: "tx-9",
    merchant: "Udemy",
    title: "React Advanced Course",
    amount: 12.99,
    type: "expense",
    category: "Education",
    date: "2026-07-04",
    paymentMethod: "PayPal",
    status: "Completed",
    notes: "Vite + React 19 course",
  },
  {
    id: "tx-10",
    merchant: "CVS Pharmacy",
    title: "Prescription Refill",
    amount: 35.00,
    type: "expense",
    category: "Health",
    date: "2026-07-06",
    paymentMethod: "Credit Card",
    status: "Completed",
    notes: "Allergy medications",
  },
  {
    id: "tx-11",
    merchant: "Amazon",
    title: "Ergonomic Office Chair",
    amount: 249.99,
    type: "expense",
    category: "Shopping",
    date: "2026-07-03",
    paymentMethod: "Credit Card",
    status: "Completed",
    notes: "Home office upgrade",
  },
  {
    id: "tx-12",
    merchant: "Tesla",
    title: "EV Charging",
    amount: 18.50,
    type: "expense",
    category: "Transport",
    date: "2026-07-09",
    paymentMethod: "Credit Card",
    status: "Completed",
    notes: "Supercharger session",
  },
  {
    id: "tx-13",
    merchant: "Steam",
    title: "Elden Ring DLC",
    amount: 39.99,
    type: "expense",
    category: "Entertainment",
    date: "2026-07-05",
    paymentMethod: "PayPal",
    status: "Completed",
    notes: "Expansion pack",
  },
  {
    id: "tx-14",
    merchant: "Nike",
    title: "Running Shoes",
    amount: 120.00,
    type: "expense",
    category: "Shopping",
    date: "2026-07-08",
    paymentMethod: "Apple Pay",
    status: "Pending",
    notes: "Pegasus 41 series",
  },
  {
    id: "tx-15",
    merchant: "PG&E",
    title: "Electric Bill",
    amount: 145.20,
    type: "expense",
    category: "Utilities",
    date: "2026-07-04",
    paymentMethod: "Debit Card",
    status: "Completed",
    notes: "Air conditioning usage",
  },
  {
    id: "tx-16",
    merchant: "Upwork",
    title: "Freelance UI Project",
    amount: 1800.00,
    type: "income",
    category: "Salary",
    date: "2026-07-06",
    paymentMethod: "PayPal",
    status: "Completed",
    notes: "Milestone payment",
  },
];

export const TransactionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"income" | "expense">("expense");
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const API_URL = "http://localhost:5000/api/transactions";

  const mapTransaction = (tx: any): Transaction => ({
    id: tx._id || tx.id,
    title: tx.title || "",
    amount: tx.amount,
    type: tx.type,
    category: tx.category,
    date: tx.date ? tx.date.split("T")[0] : new Date().toISOString().split("T")[0],
    merchant: tx.merchant || "",
    paymentMethod: tx.paymentMethod || "other",
    notes: tx.notes || "",
    status: tx.status || "Completed",
  });

  const fetchTransactions = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        setTransactions(resData.data.map(mapTransaction));
      } else {
        toast.error("Failed to load transactions");
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
      toast.error("Failed to load transactions from backend");
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchTransactions();
    } else {
      setTransactions([]);
    }
  }, [isAuthenticated, token, fetchTransactions]);

  const addTransaction = async (tx: Omit<Transaction, "id">) => {
    if (!token) return;
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(tx),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        const newTx = mapTransaction(resData.data);
        setTransactions((prev) => [newTx, ...prev]);
        toast.success(resData.message || "Transaction added! ✅");
      } else {
        toast.error(resData.message || "Failed to add transaction");
      }
    } catch (error) {
      console.error("Error adding transaction:", error);
      toast.error("Failed to add transaction");
    }
  };

  const updateTransaction = async (id: string, updatedFields: Partial<Transaction>) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedFields),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        const updatedTx = mapTransaction(resData.data);
        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? updatedTx : t))
        );
        toast.success(resData.message || "Transaction updated!");
      } else {
        toast.error(resData.message || "Failed to update transaction");
      }
    } catch (error) {
      console.error("Error updating transaction:", error);
      toast.error("Failed to update transaction");
    }
  };

  const deleteTransaction = async (id: string) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const resData = await response.json();
      if (resData.success) {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
        toast.success(resData.message || "Transaction deleted!");
      } else {
        toast.error(resData.message || "Failed to delete transaction");
      }
    } catch (error) {
      console.error("Error deleting transaction:", error);
      toast.error("Failed to delete transaction");
    }
  };

  const openAddModal = (type: "income" | "expense") => {
    setModalType(type);
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setModalType(transaction.type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        isModalOpen,
        modalType,
        editingTransaction,
        openAddModal,
        openEditModal,
        closeModal,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionsContext);
  if (context === undefined) {
    throw new Error("useTransactions must be used within a TransactionsProvider");
  }
  return context;
};

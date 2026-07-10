import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { toast } from "react-hot-toast";

export interface GoalContribution {
  id: string;
  amount: number;
  date: string;
  notes?: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string; // YYYY-MM-DD
  category: string;
  priority: "High" | "Medium" | "Low";
  color: string;
  notes?: string;
  contributions: GoalContribution[];
}

interface GoalsContextType {
  goals: Goal[];
  addGoal: (goal: Omit<Goal, "id" | "contributions">) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  addFunds: (id: string, amount: number, notes?: string) => void;
  selectedGoalId: string | null;
  setSelectedGoalId: (id: string | null) => void;
  isLoading?: boolean;
}

const GoalsContext = createContext<GoalsContextType | undefined>(undefined);

const INITIAL_GOALS: Goal[] = [
  {
    id: "goal-1",
    name: "Buy MacBook Laptop",
    targetAmount: 80000,
    savedAmount: 40000,
    deadline: "2026-10-31",
    category: "Electronics",
    priority: "Medium",
    color: "#4f46e5", // Indigo
    notes: "Apple MacBook Pro M4 with 24GB unified memory",
    contributions: [
      { id: "c-1", amount: 20000, date: "2026-07-01", notes: "Initial allocation" },
      { id: "c-2", amount: 20000, date: "2026-07-08", notes: "Freelance project bonus" },
    ],
  },
  {
    id: "goal-2",
    name: "Emergency Buffer Fund",
    targetAmount: 100000,
    savedAmount: 85000,
    deadline: "2026-12-31",
    category: "Savings",
    priority: "High",
    color: "#22c55e", // Green
    notes: "6 months equivalent of living expenses reserve",
    contributions: [
      { id: "c-3", amount: 50000, date: "2026-05-15", notes: "Opening reserves" },
      { id: "c-4", amount: 20000, date: "2026-06-15", notes: "Monthly savings transfer" },
      { id: "c-5", amount: 15000, date: "2026-07-02", notes: "Vanguard dividend yield payout" },
    ],
  },
  {
    id: "goal-3",
    name: "Europe Summer Vacation",
    targetAmount: 250000,
    savedAmount: 50000,
    deadline: "2027-06-30",
    category: "Travel",
    priority: "Low",
    color: "#f59e0b", // Yellow
    notes: "Paris, Rome and Amsterdam 14-day holiday itinerary",
    contributions: [
      { id: "c-6", amount: 50000, date: "2026-07-05", notes: "Flight tickets reservation fund" },
    ],
  },
  {
    id: "goal-4",
    name: "New iPhone Upgrade",
    targetAmount: 120000,
    savedAmount: 120000,
    deadline: "2026-06-30",
    category: "Electronics",
    priority: "Medium",
    color: "#ec4899", // Pink
    notes: "iPhone 17 Pro Max 256GB space black",
    contributions: [
      { id: "c-7", amount: 60000, date: "2026-04-20", notes: "April bonus deposit" },
      { id: "c-8", amount: 60000, date: "2026-06-25", notes: "Goal completion buyout" },
    ],
  },
  {
    id: "goal-5",
    name: "MBA Higher Studies Fund",
    targetAmount: 500000,
    savedAmount: 125000,
    deadline: "2028-09-01",
    category: "Education",
    priority: "High",
    color: "#06b6d4", // Cyan
    notes: "Tuition installment fees backup reserves",
    contributions: [
      { id: "c-9", amount: 100000, date: "2026-03-10", notes: "Savings initial route" },
      { id: "c-10", amount: 25000, date: "2026-07-04", notes: "Monthly savings allocation" },
    ],
  },
];

export const GoalsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  const API_URL = "http://localhost:5000/api/goals";

  const mapGoal = (g: any): Goal => ({
    id: g._id || g.id,
    name: g.title || "",
    targetAmount: g.targetAmount,
    savedAmount: g.currentAmount || 0,
    deadline: g.targetDate ? g.targetDate.split("T")[0] : new Date().toISOString().split("T")[0],
    category: g.category || "other",
    priority: g.priority || "Medium",
    color: g.color || "#6366f1",
    notes: g.notes || "",
    contributions: [],
  });

  const fetchGoals = useCallback(async () => {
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
        setGoals(resData.data.map(mapGoal));
      } else {
        toast.error("Failed to load goals");
      }
    } catch (error) {
      console.error("Error loading goals:", error);
      toast.error("Failed to load goals from backend");
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchGoals();
    } else {
      setGoals([]);
    }
  }, [isAuthenticated, token, fetchGoals]);

  const addGoal = async (goal: Omit<Goal, "id" | "contributions">) => {
    if (!token) return;
    try {
      // Map frontend keys to backend keys
      const backendGoal = {
        title: goal.name,
        targetAmount: goal.targetAmount,
        currentAmount: goal.savedAmount,
        targetDate: goal.deadline,
        category: goal.category,
        priority: goal.priority,
        color: goal.color,
        notes: goal.notes,
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendGoal),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        const newGoal = mapGoal(resData.data);
        setGoals((prev) => [newGoal, ...prev]);
        toast.success(resData.message || "Goal created! 🎯");
      } else {
        toast.error(resData.message || "Failed to create goal");
      }
    } catch (error) {
      console.error("Error adding goal:", error);
      toast.error("Failed to create goal");
    }
  };

  const updateGoal = async (id: string, updatedFields: Partial<Goal>) => {
    if (!token) return;
    try {
      // Map frontend fields to backend
      const backendFields: any = {};
      if (updatedFields.name !== undefined) backendFields.title = updatedFields.name;
      if (updatedFields.targetAmount !== undefined) backendFields.targetAmount = updatedFields.targetAmount;
      if (updatedFields.savedAmount !== undefined) backendFields.currentAmount = updatedFields.savedAmount;
      if (updatedFields.deadline !== undefined) backendFields.targetDate = updatedFields.deadline;
      if (updatedFields.category !== undefined) backendFields.category = updatedFields.category;
      if (updatedFields.priority !== undefined) backendFields.priority = updatedFields.priority;
      if (updatedFields.color !== undefined) backendFields.color = updatedFields.color;
      if (updatedFields.notes !== undefined) backendFields.notes = updatedFields.notes;

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(backendFields),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        const updatedGoal = mapGoal(resData.data);
        setGoals((prev) =>
          prev.map((g) => (g.id === id ? updatedGoal : g))
        );
        toast.success("Goal updated!");
      } else {
        toast.error(resData.message || "Failed to update goal");
      }
    } catch (error) {
      console.error("Error updating goal:", error);
      toast.error("Failed to update goal");
    }
  };

  const deleteGoal = async (id: string) => {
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
        setGoals((prev) => prev.filter((g) => g.id !== id));
        if (selectedGoalId === id) {
          setSelectedGoalId(null);
        }
        toast.success(resData.message || "Goal deleted");
      } else {
        toast.error(resData.message || "Failed to delete goal");
      }
    } catch (error) {
      console.error("Error deleting goal:", error);
      toast.error("Failed to delete goal");
    }
  };

  const addFunds = async (id: string, amount: number, notes?: string) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/${id}/contribute`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount }),
      });
      const resData = await response.json();
      if (resData.success && resData.data) {
        const updatedGoal = mapGoal(resData.data);
        setGoals((prev) =>
          prev.map((g) => (g.id === id ? updatedGoal : g))
        );
        toast.success(resData.message || "Amount added! 🎉");
      } else {
        toast.error(resData.message || "Failed to add contributions");
      }
    } catch (error) {
      console.error("Error contributing to goal:", error);
      toast.error("Failed to add contribution");
    }
  };

  return (
    <GoalsContext.Provider
      value={{
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        addFunds,
        selectedGoalId,
        setSelectedGoalId,
        isLoading,
      }}
    >
      {children}
    </GoalsContext.Provider>
  );
};

export const useGoals = () => {
  const context = useContext(GoalsContext);
  if (context === undefined) {
    throw new Error("useGoals must be used within a GoalsProvider");
  }
  return context;
};

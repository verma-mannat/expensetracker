import React, { createContext, useContext, useState, useEffect } from "react";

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
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem("finwise_goals");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing goals from localStorage", e);
      }
    }
    return INITIAL_GOALS;
  });

  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("finwise_goals", JSON.stringify(goals));
  }, [goals]);

  const addGoal = (goal: Omit<Goal, "id" | "contributions">) => {
    const newGoal: Goal = {
      ...goal,
      id: `goal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      contributions: goal.savedAmount > 0 ? [
        { id: `c-${Date.now()}`, amount: goal.savedAmount, date: new Date().toISOString().split("T")[0], notes: "Initial savings" }
      ] : [],
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const updateGoal = (id: string, updatedFields: Partial<Goal>) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updatedFields } : g))
    );
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    if (selectedGoalId === id) {
      setSelectedGoalId(null);
    }
  };

  const addFunds = (id: string, amount: number, notes?: string) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          const newContribution: GoalContribution = {
            id: `c-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            amount,
            date: new Date().toISOString().split("T")[0],
            notes: notes || "Contribution",
          };
          const nextSaved = Math.min(g.savedAmount + amount, g.targetAmount);
          return {
            ...g,
            savedAmount: nextSaved,
            contributions: [newContribution, ...g.contributions],
          };
        }
        return g;
      })
    );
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

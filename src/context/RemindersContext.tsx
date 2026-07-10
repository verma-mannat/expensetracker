import React, { createContext, useContext, useState, useEffect } from "react";

export interface Reminder {
  id: string;
  title: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: "salary" | "bill" | "subscription" | "goal" | "reminder";
  repeat: "None" | "Weekly" | "Monthly" | "Yearly";
  notes?: string;
  priority: "High" | "Medium" | "Low";
  status: "Completed" | "Pending" | "Paid" | "Unpaid";
}

interface RemindersContextType {
  reminders: Reminder[];
  addReminder: (reminder: Omit<Reminder, "id">) => void;
  deleteReminder: (id: string) => void;
  toggleStatus: (id: string) => void;
  isReminderModalOpen: boolean;
  setReminderModalOpen: (open: boolean) => void;
}

const RemindersContext = createContext<RemindersContextType | undefined>(undefined);

const INITIAL_REMINDERS: Reminder[] = [
  {
    id: "rem-1",
    title: "Monthly Salary",
    amount: 5000,
    date: "2026-07-01",
    category: "salary",
    repeat: "Monthly",
    notes: "Direct deposit from Acme Corp",
    priority: "High",
    status: "Completed",
  },
  {
    id: "rem-2",
    title: "PG&E Electric Bill",
    amount: 145,
    date: "2026-07-04",
    category: "bill",
    repeat: "Monthly",
    notes: "Summer cooling charges",
    priority: "High",
    status: "Completed",
  },
  {
    id: "rem-3",
    title: "Spotify Premium",
    amount: 10,
    date: "2026-07-12",
    category: "subscription",
    repeat: "Monthly",
    notes: "Music streaming subscription",
    priority: "Low",
    status: "Pending",
  },
  {
    id: "rem-4",
    title: "Netflix Subscription",
    amount: 16,
    date: "2026-07-15",
    category: "subscription",
    repeat: "Monthly",
    notes: "Shared family subscription plan",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "rem-5",
    title: "Apple iCloud+",
    amount: 3,
    date: "2026-07-18",
    category: "subscription",
    repeat: "Monthly",
    notes: "iCloud 200GB storage upgrade",
    priority: "Low",
    status: "Pending",
  },
  {
    id: "rem-6",
    title: "Adobe Creative Cloud",
    amount: 53,
    date: "2026-07-22",
    category: "bill",
    repeat: "Monthly",
    notes: "Design tools suite license",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "rem-7",
    title: "Rent Payment Deadline",
    amount: 1200,
    date: "2026-07-01",
    category: "bill",
    repeat: "Monthly",
    notes: "July rent for apartment",
    priority: "High",
    status: "Completed",
  },
  {
    id: "rem-8",
    title: "Savings Goal Milestone",
    amount: 1000,
    date: "2026-07-28",
    category: "goal",
    repeat: "None",
    notes: "Monthly emergency fund allocation target",
    priority: "High",
    status: "Pending",
  },
  {
    id: "rem-9",
    title: "Credit Card Payment Due",
    amount: 450,
    date: "2026-07-25",
    category: "bill",
    repeat: "Monthly",
    notes: "Avoid interest charges",
    priority: "High",
    status: "Pending",
  },
  {
    id: "rem-10",
    title: "Car Insurance Payment",
    amount: 85,
    date: "2026-07-20",
    category: "reminder",
    repeat: "Monthly",
    notes: "Auto-debit from bank account",
    priority: "Medium",
    status: "Pending",
  },
];

export const RemindersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem("finwise_reminders");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing reminders from localStorage", e);
      }
    }
    return INITIAL_REMINDERS;
  });

  const [isReminderModalOpen, setReminderModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("finwise_reminders", JSON.stringify(reminders));
  }, [reminders]);

  const addReminder = (rem: Omit<Reminder, "id">) => {
    const newRem: Reminder = {
      ...rem,
      id: `rem-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setReminders((prev) => [newRem, ...prev].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
  };

  const deleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const toggleStatus = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextStatus: Reminder["status"] =
            r.status === "Completed" || r.status === "Paid" ? "Pending" : "Completed";
          return { ...r, status: nextStatus };
        }
        return r;
      })
    );
  };

  return (
    <RemindersContext.Provider
      value={{
        reminders,
        addReminder,
        deleteReminder,
        toggleStatus,
        isReminderModalOpen,
        setReminderModalOpen,
      }}
    >
      {children}
    </RemindersContext.Provider>
  );
};

export const useReminders = () => {
  const context = useContext(RemindersContext);
  if (context === undefined) {
    throw new Error("useReminders must be used within a RemindersProvider");
  }
  return context;
};

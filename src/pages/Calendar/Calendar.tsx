import React, { useState } from "react";
import CalendarComponent from "react-calendar";
import { Plus, Bell, Calendar as CalendarIcon, Sparkles } from "lucide-react";
import { useReminders } from "../../context/RemindersContext";
import { formatCurrency } from "../../lib/format";
import CalendarEvent from "../../components/Calendar/CalendarEvent";
import ReminderModal from "../../components/Calendar/ReminderModal";
import "./Calendar.css";
import "react-calendar/dist/Calendar.css"; // Base styles, overridden by Calendar.css

export default function Calendar() {
  const { reminders, setReminderModalOpen } = useReminders();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date("2026-07-10")); // Set default mockup today's date

  const handleDateChange = (val: any) => {
    if (val instanceof Date) {
      setSelectedDate(val);
    }
  };

  const selectedDateStr = selectedDate.toISOString().split("T")[0];

  // Filter events
  const selectedDayEvents = reminders.filter((r) => r.date === selectedDateStr);

  // Today's Bills (specifically July 10, 2026 in mock)
  const todayBills = reminders.filter((r) => r.date === "2026-07-10" && r.category === "bill");
  // Tomorrow's Bills (July 11, 2026)
  const tomorrowBills = reminders.filter((r) => r.date === "2026-07-11" && r.category === "bill");
  // Subscriptions & EMIs
  const subscriptions = reminders.filter((r) => r.category === "subscription");
  const urgentReminders = reminders.filter((r) => r.priority === "High" && r.status === "Pending");

  // Dot marker content builder inside date tiles
  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view !== "month") return null;
    const dateStr = date.toISOString().split("T")[0];
    const dayEvents = reminders.filter((r) => r.date === dateStr);

    if (dayEvents.length === 0) return null;

    return (
      <div className="flex gap-0.5 justify-center mt-1.5 flex-wrap max-w-full">
        {dayEvents.map((evt) => {
          let dotColor = "bg-purple-500";
          if (evt.category === "salary") dotColor = "bg-positive"; // green
          else if (evt.category === "bill") dotColor = "bg-negative"; // red
          else if (evt.category === "subscription") dotColor = "bg-warning"; // orange
          else if (evt.category === "goal") dotColor = "bg-blue-500"; // blue

          return (
            <span
              key={evt.id}
              className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColor}`}
              title={`${evt.category}: ${evt.title}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-h">
            Smart Calendar
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track subscription renewals, goal deadlines, monthly billing, and payroll.
          </p>
        </div>
        <button
          onClick={() => setReminderModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-card hover:opacity-90 active:scale-98 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Reminder
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px] items-start">
        {/* Left Column: Calendar + Summary Cards */}
        <div className="space-y-6 min-w-0">
          {/* Calendar Card */}
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md">
            <CalendarComponent
              value={selectedDate}
              onChange={handleDateChange}
              tileContent={tileContent}
              className="w-full"
            />
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Cards 1: Daily Bills & Reminders */}
            <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
              <h3 className="font-bold text-text-h flex items-center gap-2 text-sm">
                <Bell className="h-4.5 w-4.5 text-negative animate-bounce" />
                Alerts & EMI Deadlines
              </h3>
              
              <div className="space-y-3 text-xs">
                {/* Today */}
                <div className="flex items-center justify-between border-b border-border/20 pb-2">
                  <span className="font-semibold text-text-h">Today's Bills (Jul 10):</span>
                  <span className="font-bold text-negative">
                    {todayBills.length > 0
                      ? formatCurrency(todayBills.reduce((sum, b) => sum + b.amount, 0))
                      : "None"}
                  </span>
                </div>
                {/* Tomorrow */}
                <div className="flex items-center justify-between border-b border-border/20 pb-2">
                  <span className="font-semibold text-text-h">Tomorrow's Bills (Jul 11):</span>
                  <span className="font-bold text-muted">
                    {tomorrowBills.length > 0
                      ? formatCurrency(tomorrowBills.reduce((sum, b) => sum + b.amount, 0))
                      : "None"}
                  </span>
                </div>
                {/* High Priority Alerts */}
                <div className="space-y-2 pt-1">
                  <p className="font-bold text-text-h text-[11px] uppercase tracking-wider text-muted">
                    Urgent Actions Pending:
                  </p>
                  {urgentReminders.slice(0, 3).map((r) => (
                    <div key={r.id} className="flex justify-between items-center text-muted font-medium bg-bg/20 p-2 rounded-inner border border-border/10">
                      <span className="truncate max-w-[150px]">{r.title}</span>
                      <span className="font-extrabold text-negative text-[11px]">
                        {formatCurrency(r.amount)} (due {r.date.split("-")[2]})
                      </span>
                    </div>
                  ))}
                  {urgentReminders.length === 0 && (
                    <p className="text-[11px] font-medium text-positive">All high priority bills are paid!</p>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Cards 2: Subscriptions & Renewals */}
            <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
              <h3 className="font-bold text-text-h flex items-center gap-2 text-sm">
                <Sparkles className="h-4.5 w-4.5 text-warning" />
                Active Subscription Ceilings
              </h3>
              
              <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                {subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between text-xs text-muted font-medium bg-bg/20 p-2.5 rounded-inner border border-border/10"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-warning" />
                      <span className="font-bold text-text-h truncate max-w-[140px]">{sub.title}</span>
                    </div>
                    <span className="font-extrabold text-text-h">{formatCurrency(sub.amount)}/mo</span>
                  </div>
                ))}
                {subscriptions.length === 0 && (
                  <p className="text-xs font-semibold text-muted text-center py-6">No monthly subscriptions active.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Date details agenda events & Drawer modals */}
        <div className="space-y-6">
          <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md flex flex-col min-h-[460px] justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-text-h">Agenda List</h3>
              </div>
              <p className="text-xs text-muted mb-4 font-semibold">
                Events for {selectedDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>

              {/* Day Events Listing */}
              <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
                {selectedDayEvents.map((evt, idx) => (
                  <CalendarEvent key={evt.id} event={evt} index={idx} />
                ))}
                {selectedDayEvents.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-16 text-center select-none">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-border/20 text-muted">
                      <CalendarIcon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 font-bold text-text-h text-sm">No events scheduled</h4>
                    <p className="mt-1 text-xs text-muted max-w-[180px]">
                      Enjoy your day! Tap on the "Add Reminder" button to schedulize items.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border/20 text-xs text-muted text-center font-medium">
              Hover items to display actions
            </div>
          </div>
        </div>
      </div>

      {/* Floating Add Reminder Button (bottom-right) */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button
          onClick={() => setReminderModalOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl hover:shadow-lift transition-shadow duration-300 focus:outline-none"
          title="Add Reminder"
        >
          <Plus className="h-6 w-6" />
        </button>
      </div>

      {/* Reminder modal mount */}
      <ReminderModal />
    </div>
  );
}

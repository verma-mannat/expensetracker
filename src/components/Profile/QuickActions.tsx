import React from "react";
import { Edit3, Lock, FileJson, FileSpreadsheet, LogOut, Compass } from "lucide-react";
import { toast } from "react-hot-toast";

interface QuickActionsProps {
  onEditClick: () => void;
  onLogoutClick: () => void;
}

export default function QuickActions({ onEditClick, onLogoutClick }: QuickActionsProps) {
  const handlePasswordReset = () => {
    toast.success("Password reset instructions dispatched to your verified email!");
  };

  const handleDownloadBackup = () => {
    toast.loading("Compiling raw JSON file backup...", { id: "backup-dl" });
    setTimeout(() => {
      toast.success("JSON backup downloaded successfully!", { id: "backup-dl" });
    }, 1500);
  };

  const handleExportReports = () => {
    toast.loading("Generating full analytical charts PDF report...", { id: "rep-pdf" });
    setTimeout(() => {
      toast.success("Full reports successfully compiled and downloaded!", { id: "rep-pdf" });
    }, 1500);
  };

  const actions = [
    { label: "Update Profile Parameters", desc: "Modify email name or configurations", icon: Edit3, onClick: onEditClick, color: "text-primary border-primary/20 bg-primary/5 hover:bg-primary/10" },
    { label: "Reset Password Keys", desc: "Dispatch credential reset links", icon: Lock, onClick: handlePasswordReset, color: "text-amber-500 border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10" },
    { label: "Download Raw JSON", desc: "Export full backup schema state", icon: FileJson, onClick: handleDownloadBackup, color: "text-indigo-500 border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10" },
    { label: "Export Full PDF Reports", desc: "Download consolidated stats PDF", icon: FileSpreadsheet, onClick: handleExportReports, color: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10" },
    { label: "Logout Account Session", desc: "Clean caching and exit workspace", icon: LogOut, onClick: onLogoutClick, color: "text-rose-500 border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10" },
  ];

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4 text-left">
      <div>
        <h4 className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5 border-b border-border/20 pb-3 mb-4">
          <Compass className="h-4.5 w-4.5 text-primary" />
          Quick Account Actions
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.label}
              onClick={act.onClick}
              className={`rounded-inner border p-4 flex flex-col justify-between items-start text-left h-[130px] cursor-pointer transition-all duration-300 ${act.color}`}
              type="button"
            >
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10 shrink-0">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight space-y-0.5 mt-4">
                <div className="font-extrabold text-xs">{act.label}</div>
                <div className="text-[9px] opacity-75">{act.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
export { QuickActions };

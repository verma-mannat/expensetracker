import React from "react";
import { Sliders, Sun, Moon, Bell, FileDown, Globe, Languages } from "lucide-react";
import { toast } from "react-hot-toast";

interface SettingsData {
  theme: "dark" | "light";
  currency: string;
  language: string;
  notifications: boolean;
  autoExport: boolean;
}

interface ProfileSettingsProps {
  settings: SettingsData;
  onSettingChange: (key: keyof SettingsData, val: any) => void;
}

export default function ProfileSettings({ settings, onSettingChange }: ProfileSettingsProps) {
  const handleToggle = (key: "notifications" | "autoExport") => {
    const nextVal = !settings[key];
    onSettingChange(key, nextVal);
    toast.success(`${key === "notifications" ? "Notification settings" : "Auto-export configurations"} updated`);
  };

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-6 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h uppercase tracking-wider border-b border-border/20 pb-3 mb-4 flex items-center gap-1.5">
          <Sliders className="h-4.5 w-4.5 text-primary" />
          Settings Preferences
        </h4>
      </div>

      <div className="space-y-4">
        {/* Toggle dark mode */}
        <div className="flex items-center justify-between p-3.5 rounded-inner bg-bg/50 border border-border/30">
          <div className="flex items-center gap-3">
            {settings.theme === "dark" ? (
              <Moon className="h-5 w-5 text-primary" />
            ) : (
              <Sun className="h-5 w-5 text-amber-500" />
            )}
            <div className="leading-tight text-xs font-semibold">
              <div className="text-text-h font-bold">Dark Mode Preference</div>
              <div className="text-muted">Use high contrast night palette interfaces</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const nextTheme = settings.theme === "dark" ? "light" : "dark";
              onSettingChange("theme", nextTheme);
              toast.success(`Theme set to ${nextTheme} mode`);
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.theme === "dark" ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.theme === "dark" ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Notifications Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-inner bg-bg/50 border border-border/30">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-primary" />
            <div className="leading-tight text-xs font-semibold">
              <div className="text-text-h font-bold">Push Alerts Notifications</div>
              <div className="text-muted">Receive alerts on calendar bill milestones due dates</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("notifications")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.notifications ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.notifications ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Auto Export Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-inner bg-bg/50 border border-border/30">
          <div className="flex items-center gap-3">
            <FileDown className="h-5 w-5 text-primary" />
            <div className="leading-tight text-xs font-semibold">
              <div className="text-text-h font-bold">Auto Backup Exports</div>
              <div className="text-muted">Generate CSV report updates automatically at cycle ends</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("autoExport")}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.autoExport ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                settings.autoExport ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Currency & Language settings */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
              Select Currency
            </label>
            <select
              value={settings.currency}
              onChange={(e) => onSettingChange("currency", e.target.value)}
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
              Select Language
            </label>
            <select
              value={settings.language}
              onChange={(e) => onSettingChange("language", e.target.value)}
              className="w-full rounded-inner border border-border/60 bg-bg/50 px-3 py-2 text-xs text-text-h focus:outline-none"
            >
              <option value="English">English (US)</option>
              <option value="Spanish">Spanish (ES)</option>
              <option value="Hindi">Hindi (IN)</option>
              <option value="French">French (FR)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ProfileSettings };
export type { SettingsData };

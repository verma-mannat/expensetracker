import React from "react";
import { User, Mail, Phone, Globe, DollarSign, Languages } from "lucide-react";

interface AccountInfoProps {
  name: string;
  email: string;
  phone: string;
  country: string;
  currency: string;
  language: string;
}

export default function AccountInfo({
  name,
  email,
  phone,
  country,
  currency,
  language,
}: AccountInfoProps) {
  const fields = [
    { label: "Account Username", val: name, icon: User },
    { label: "Email Address", val: email, icon: Mail },
    { label: "Contact Phone", val: phone || "+91 98765 43210", icon: Phone },
    { label: "Country of Residence", val: country || "India", icon: Globe },
    { label: "Default Currency Symbol", val: currency || "INR (₹)", icon: DollarSign },
    { label: "Display Language", val: language || "English (US)", icon: Languages },
  ];

  return (
    <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4 text-left">
      <div>
        <h4 className="text-sm font-bold text-text-h uppercase tracking-wider border-b border-border/20 pb-3 mb-4">
          Account Information Details
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {fields.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.label}
              className="flex items-center gap-3.5 p-3.5 rounded-inner bg-bg/50 border border-border/30"
            >
              <div className="grid h-9 w-9 place-items-center rounded-inner bg-primary/10 text-primary shrink-0 border border-primary/15">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight space-y-0.5 min-w-0">
                <span className="text-[9px] font-bold text-muted uppercase tracking-wider block">
                  {f.label}
                </span>
                <span className="font-extrabold text-text-h text-sm truncate block" title={f.val}>
                  {f.val}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export { AccountInfo };

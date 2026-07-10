import { ChevronDown } from "lucide-react";

interface DropdownProps {
  label: string;
  variant?: "pill" | "ghost";
}

/** Static rounded-pill dropdown (visual only — no menu logic yet). */
export default function Dropdown({ label, variant = "ghost" }: DropdownProps) {
  return (
    <button
      type="button"
      className={[
        "inline-flex items-center gap-1.5 rounded-full text-sm font-medium transition-colors",
        variant === "pill"
          ? "bg-bg px-3.5 py-2 text-text hover:bg-black/5"
          : "px-2.5 py-1.5 text-muted hover:text-text",
      ].join(" ")}
    >
      {label}
      <ChevronDown className="h-4 w-4" />
    </button>
  );
}

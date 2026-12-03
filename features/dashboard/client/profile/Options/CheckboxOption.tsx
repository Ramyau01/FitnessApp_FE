"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Checkbox Option Row ───────────────────────────────────────────────────────

interface CheckboxOptionProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export function CheckboxOption({
  label,
  checked,
  onToggle,
}: CheckboxOptionProps) {
  return (
    <div
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && onToggle()}
      className={cn(
        "flex items-center gap-4 w-full px-4 py-3.5 rounded-lg cursor-pointer",
        "border-[1.5px] transition-all duration-150 select-none",
        "bg-muted hover:border-border",
        checked
          ? "border-red-700 bg-background"
          : "border-transparent hover:border-border"
      )}
    >
      <div
        className={cn(
          "w-4.5 h-4.5 rounded shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150",
          checked ? "bg-red-700 border-red-700" : "bg-background border-border"
        )}
      >
        {checked && <Check className="w-2.5 h-2.5 text-white stroke-3" />}
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

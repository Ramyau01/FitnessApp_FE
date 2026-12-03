"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

// ───  Date Picker Option Row ──────────────────────────────────────────────────────────

interface DatePickerOptionProps {
  value: number | null;
  onChange: (age: number | null) => void;
  onBlur: (value: number | null) => void;
  error?: string;
}

export function DatePickerOption({
  value,
  onChange,
  onBlur,
  error,
}: DatePickerOptionProps) {
  const [dob, setDob] = useState<string>("");
  const isFilled = value !== null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    setDob(date);

    if (!date) {
      onChange(null);
      return;
    }

    const birth = new Date(date);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    onChange(age > 0 ? age : null);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-4 w-full px-4 py-3.5 rounded-lg",
        "border-[1.5px] transition-all duration-150",
        "bg-muted",
        isFilled ? "border-red-700 bg-background" : "border-transparent"
      )}
    >
      {/* <div
        className={cn(
          "w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150 bg-background",
          isFilled ? "border-red-700" : "border-border"
        )}
      >
        {isFilled && <div className="w-2 h-2 rounded-full bg-red-700" />}
      </div> */}

      <p className="text-sm font-medium flex-1">Date of Birth</p>

      <div className="flex items-center gap-3">
        <input
          type="date"
          value={dob}
          max={new Date().toISOString().split("T")[0]}
          onChange={handleChange}
          onBlur={() => onBlur(value)}
          className={cn(
            "bg-transparent outline-none text-sm cursor-pointer",
            "border-b-[1.5px] transition-colors duration-150 pb-0.5",
            isFilled
              ? "border-red-700 text-foreground"
              : "border-border text-muted-foreground"
          )}
        />
        {isFilled && (
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {value} yrs
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

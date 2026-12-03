"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type WeightUnit = "kg" | "lbs";

interface WeightInputOptionProps {
  value: number | null;
  onChange: (value: number | null) => void;
  onBlur: (value: number | null) => void;
  error?: string;
}

export function WeightInputOption({
  value,
  onChange,
  onBlur,
  error,
}: WeightInputOptionProps) {
  const [unit, setUnit] = useState<WeightUnit>("kg");
  const isFilled = value !== null && value !== 0;

  const handleUnitChange = (newUnit: WeightUnit) => {
    setUnit(newUnit);
    if (value === null) return;
    // convert existing value when switching units
    const converted =
      newUnit === "lbs"
        ? parseFloat((value * 2.20462).toFixed(1))
        : parseFloat((value / 2.20462).toFixed(1));
    onChange(converted);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-4 w-full px-4 py-3.5 rounded-lg",
        "border-[1.5px] transition-all duration-150 bg-muted",
        isFilled ? "border-red-700 bg-background" : "border-transparent"
      )}
    >
      {/* <div
        className={cn(
          "w-4.5 h-4.5 rounded-full shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150 bg-background",
          isFilled ? "border-red-700" : "border-border"
        )}
      >
        {isFilled && <div className="w-2 h-2 rounded-full bg-red-700" />}
      </div> */}

      <p className="text-sm font-medium flex-1">Weight</p>

      <div className="flex items-center gap-3">
        {/* Unit toggle */}
        <div className="flex items-center rounded-md border border-border overflow-hidden text-xs">
          {(["kg", "lbs"] as WeightUnit[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => handleUnitChange(u)}
              className={cn(
                "px-2 py-0.5 transition-colors duration-150",
                unit === u
                  ? "bg-red-700 text-white"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {u}
            </button>
          ))}
        </div>

        {/* Value input */}
        <input
          type="number"
          placeholder="0"
          value={value ?? ""}
          min={unit === "kg" ? 30 : 66}
          max={unit === "kg" ? 300 : 660}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(isNaN(parsed) ? null : parsed);
          }}
          onBlur={() => onBlur(value)}
          className={cn(
            "w-16 text-right bg-transparent border-b-[1.5px] outline-none",
            "text-sm font-medium placeholder:text-muted-foreground",
            "transition-colors duration-150",
            isFilled ? "border-red-700" : "border-border"
          )}
        />
        <span className="text-xs text-muted-foreground w-6">{unit}</span>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

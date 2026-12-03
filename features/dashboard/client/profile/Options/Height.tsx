"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type HeightUnit = "cm" | "ft";

interface HeightInputOptionProps {
  value: number | null; // always stored in cm
  onChange: (value: number | null) => void;
  onBlur: (value: number | null) => void;
  error?: string;
}

export function HeightInputOption({
  value,
  onChange,
  onBlur,
  error,
}: HeightInputOptionProps) {
  const [unit, setUnit] = useState<HeightUnit>("cm");
  const [feet, setFeet] = useState<number | null>(null);
  const [inches, setInches] = useState<number | null>(null);
  const isFilled = value !== null && value !== 0;

  const handleUnitChange = (newUnit: HeightUnit) => {
    setUnit(newUnit);
    if (value === null) return;

    if (newUnit === "ft") {
      // cm → ft/in
      const totalInches = value / 2.54;
      setFeet(Math.floor(totalInches / 12));
      setInches(parseFloat((totalInches % 12).toFixed(1)));
    }
    // ft → cm is handled in handleFeetInches, no need to convert back here
  };

  const handleFeetInches = (
    newFeet: number | null,
    newInches: number | null
  ) => {
    setFeet(newFeet);
    setInches(newInches);
    const f = newFeet ?? 0;
    const i = newInches ?? 0;
    if (f === 0 && i === 0) {
      onChange(null);
      return;
    }
    // store as cm internally
    const cm = parseFloat(((f * 12 + i) * 2.54).toFixed(1));
    onChange(cm);
  };

  const displayCm = unit === "cm" ? value : null;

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

      <p className="text-sm font-medium flex-1">Height</p>

      <div className="flex items-center gap-3">
        {/* Unit toggle */}
        <div className="flex items-center rounded-md border border-border overflow-hidden text-xs">
          {(["cm", "ft"] as HeightUnit[]).map((u) => (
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

        {/* cm input */}
        {unit === "cm" && (
          <>
            <input
              type="number"
              placeholder="0"
              value={displayCm ?? ""}
              min={100}
              max={250}
              onChange={(e) => {
                const parsed = parseFloat(e.target.value);
                onChange(isNaN(parsed) ? null : parsed);
              }}
              onBlur={() => onBlur(value)}
              className={cn(
                "w-16 text-right bg-transparent border-b-[1.5px] outline-none",
                "text-sm font-medium placeholder:text-muted-foreground transition-colors duration-150",
                isFilled ? "border-red-700" : "border-border"
              )}
            />
            <span className="text-xs text-muted-foreground w-4">cm</span>
          </>
        )}

        {/* ft / in inputs */}
        {unit === "ft" && (
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              placeholder="0"
              value={feet ?? ""}
              min={3}
              max={8}
              onChange={(e) => {
                const parsed = parseInt(e.target.value);
                handleFeetInches(isNaN(parsed) ? null : parsed, inches);
              }}
              onBlur={() => onBlur(value)}
              className={cn(
                "w-10 text-right bg-transparent border-b-[1.5px] outline-none",
                "text-sm font-medium placeholder:text-muted-foreground transition-colors duration-150",
                isFilled ? "border-red-700" : "border-border"
              )}
            />
            <span className="text-xs text-muted-foreground">ft</span>
            <input
              type="number"
              placeholder="0"
              value={inches ?? ""}
              min={0}
              max={11}
              onChange={(e) => {
                const parsed = parseFloat(e.target.value);
                handleFeetInches(feet, isNaN(parsed) ? null : parsed);
              }}
              onBlur={() => onBlur(value)}
              className={cn(
                "w-10 text-right bg-transparent border-b-[1.5px] outline-none",
                "text-sm font-medium placeholder:text-muted-foreground transition-colors duration-150",
                isFilled ? "border-red-700" : "border-border"
              )}
            />
            <span className="text-xs text-muted-foreground">in</span>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

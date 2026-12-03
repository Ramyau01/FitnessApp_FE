"use client";
import { PanelTitle } from "../PanelTitle";
import { PanelSub } from "../PanelSub";
// import { OnboardingFormData } from "@/types/profile";
import { OnboardingFormDataType } from "@/types/profile.types";
import { RadioOption } from "@/features/dashboard/client/profile/Options/RadioOption";
import { cn } from "@/lib/utils";
import z from "zod";
import { HabitsStepSchema } from "@/types/schemas/Habits";

type Updater = (patch: Partial<OnboardingFormDataType>) => void;

const TOBACCO_ALCOHOL_OPTIONS = [
  { value: "none", label: "None", description: "I don't smoke or drink" },
  {
    value: "alcohol_only",
    label: "Alcohol only",
    description: "Occasional or regular drinking",
  },
  {
    value: "tobacco_only",
    label: "Tobacco only",
    description: "Cigarettes, vaping, or chewing",
  },
  { value: "both", label: "Both", description: "Alcohol and tobacco" },
];

const SLEEP_QUALITY_OPTIONS = [
  { value: "poor", label: "Poor", description: "Restless, unrefreshed" },
  { value: "fair", label: "Fair", description: "Sometimes disturbed" },
  { value: "good", label: "Good", description: "Mostly restful" },
  {
    value: "excellent",
    label: "Excellent",
    description: "Deep, consistent sleep",
  },
];

const SLEEP_HOURS = [5, 6, 7];

const STRESS_LABELS: Record<number, string> = {
  1: "Very low",
  2: "Low",
  3: "Mild",
  4: "Moderate",
  5: "Noticeable",
  6: "High",
  7: "Very high",
  8: "Intense",
  9: "Overwhelming",
  10: "Extreme",
};

interface LifestyleStepProps {
  tobaccoAlcohol: string | null;
  sleepHours: number | null;
  sleepQuality: string | null;
  stressLevel: number | null;
  update: Updater;
  errors: Partial<Record<string, string>>;
  validateField: (
    schema: z.ZodObject<z.ZodRawShape>,
    field: string,
    value: unknown
  ) => void;
  clearError: (field: keyof OnboardingFormDataType) => void;
}

export function LifestyleStep({
  tobaccoAlcohol,
  sleepHours,
  sleepQuality,
  stressLevel,
  update,
  errors,
  validateField,
  clearError,
}: LifestyleStepProps) {
  function setSleepHours(hours: number) {
    update({ sleepHours: hours });
    if (errors.sleepHours) clearError(errors.sleepHours);
  }
  return (
    <div>
      {/* <PanelTitle>Lifestyle</PanelTitle> */}
      <PanelSub>
        Helps us understand your daily habits for a better-fit program.
      </PanelSub>

      {/* <div className="flex flex-col gap-2.5 mt-4 mb-3"> */}
      {/* ── Sleep Hours ── */}

      <div className="flex flex-col gap-2.5 mt-4 mb-3 px-4 py-3.5 rounded-lg border-[1.5px] bg-muted transition-all duration-150 border-transparent">
        <p className="text-sm font-medium text-foreground">
          How many hours do you sleep on average?
        </p>
        <div className="flex gap-2">
          {/* edge case — less than 4 or more than 10 */}
          <button
            type="button"
            onClick={() => setSleepHours(3)}
            className={cn(
              "px-3 h-8 rounded-lg border text-sm font-medium transition-all",
              sleepHours !== null && sleepHours < 6
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-muted text-foreground hover:border-primary/50"
            )}
          >
            &lt;5h
          </button>
          {SLEEP_HOURS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setSleepHours(h)}
              className={cn(
                "w-8 h-8 rounded-lg border text-sm font-medium transition-all",
                sleepHours === h
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-muted text-foreground hover:border-primary/50"
              )}
            >
              {h}h
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSleepHours(11)}
            className={cn(
              "px-3 h-8 rounded-lg border text-sm font-medium transition-all",
              sleepHours !== null && sleepHours > 8
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-muted text-foreground hover:border-primary/50"
            )}
          >
            8h+
          </button>
        </div>
        {errors.sleepHours && (
          <p className="text-xs text-red-500">{errors.sleepHours}</p>
        )}
      </div>

      {/* ── Sleep Quality ── */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3 px-4 py-3.5 rounded-lg border-[1.5px] bg-muted transition-all duration-150 border-transparent">
        <p className="text-sm font-medium text-foreground">
          How would you rate your sleep quality?
        </p>
        <select
          value={sleepQuality ?? ""}
          onChange={(e) => update({ sleepQuality: e.target.value || null })}
          onBlur={(val) => validateField(HabitsStepSchema, "sleepQuality", val)}
          className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="" disabled>
            Select an option
          </option>
          {SLEEP_QUALITY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label} — {opt.description}
            </option>
          ))}
        </select>
        {errors.sleepQuality && (
          <p className="text-xs text-red-500">{errors.sleepQuality}</p>
        )}
      </div>

      {/* ── Stress Level ── */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3 px-4 py-3.5 rounded-lg border-[1.5px] bg-muted transition-all duration-150 border-transparent">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">
            What is your current stress level?
          </p>
          {stressLevel !== null && (
            <span className="text-sm font-medium text-primary">
              {stressLevel} — {STRESS_LABELS[stressLevel]}
            </span>
          )}
        </div>

        <input
          type="range"
          min={1}
          max={10}
          step={1}
          value={stressLevel ?? 5}
          onChange={(e) => update({ stressLevel: Number(e.target.value) })}
          onBlur={(val) => validateField(HabitsStepSchema, "stressLevel", val)}
          className="w-full accent-primary"
        />

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>1 — Very low</span>
          <span>10 — Extreme</span>
        </div>

        {/* Stress indicator pills */}
        {stressLevel !== null && (
          <p
            className={cn(
              "text-xs px-3 py-1.5 rounded-md w-fit",
              stressLevel <= 3
                ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                : stressLevel <= 6
                ? "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
            )}
          >
            {stressLevel <= 3
              ? "Low stress — great foundation for training"
              : stressLevel <= 6
              ? "Moderate stress — recovery days will be important"
              : "High stress — program will factor in recovery carefully"}
          </p>
        )}
        {errors.stressLevel && (
          <p className="text-xs text-red-500">{errors.stressLevel}</p>
        )}
      </div>
      {/* ── Tobacco & Alcohol ── */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3 px-4 py-3.5 rounded-lg border-[1.5px] bg-muted transition-all duration-150 border-transparent">
        <p className="text-sm font-medium text-foreground">
          Do you use tobacco or alcohol?
        </p>

        <select
          value={tobaccoAlcohol ?? ""}
          onChange={(e) => update({ tobaccoAlcohol: e.target.value || null })}
          onBlur={(val) =>
            validateField(HabitsStepSchema, "tobaccoAlcohol", val)
          }
          className="w-full rounded-md border border-border bg-background px-3
            py-2 text-sm text-foreground focus:outline-none focus:ring-2
            focus:ring-ring"
        >
          <option value="" disabled>
            Select an option
          </option>
          {TOBACCO_ALCOHOL_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label} — {opt.description}
            </option>
          ))}
        </select>
        {errors.tobaccoAlcohol && (
          <p className="text-xs text-red-500">{errors.tobaccoAlcohol}</p>
        )}
      </div>
    </div>
  );
}

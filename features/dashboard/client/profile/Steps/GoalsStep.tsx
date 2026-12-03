"use client";

import { PanelTitle } from "./PanelTitle";
import { PanelSub } from "./PanelSub";
import { SelectLabel } from "./SelectLabel";
import { CheckboxOption } from "../Options/CheckboxOption";
import {
  OnboardingFormDataType,
  GoalStepType,
  GoalValue,
} from "@/types/profile.types";

import { GOALS } from "@/lib/data";

type Updater = (patch: Partial<OnboardingFormDataType>) => void;
// ─── Step: Goals ──────────────────────────────────────────────────────────────

interface GoalsStepProps {
  goals: GoalStepType;
  update: Updater;
  errors: Partial<Record<string, string>>;
  clearError: (field: keyof OnboardingFormDataType) => void;
}

export function GoalsStep({
  goals,
  update,
  errors,
  clearError,
}: GoalsStepProps) {
  const toggle = (value: GoalValue) => {
    const next = goals.includes(value)
      ? goals.filter((g) => g !== value)
      : [...goals, value];
    update({ goals: next });
    clearError("goals");
  };

  return (
    <div>
      {/* <PanelTitle>What are your fitness goals?</PanelTitle> */}
      <PanelSub>
        What are your fitness goals? We'll recommend your perfect plan based on
        your goals, fitness level, unique circumstances, and motivation style.
      </PanelSub>
      <SelectLabel>Select all that apply</SelectLabel>

      <div className="flex flex-col gap-2.5">
        {GOALS.map((goal) => (
          <CheckboxOption
            key={goal.value}
            label={goal.label}
            checked={goals.includes(goal.value)}
            onToggle={() => toggle(goal.value)}
          />
        ))}
        {errors.goals && (
          <p className="text-sm text-red-500 py-2">{errors.goals}</p>
        )}
      </div>
    </div>
  );
}

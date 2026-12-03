import { PanelTitle } from "./PanelTitle";
import { PanelSub } from "./PanelSub";
import { SelectLabel } from "./SelectLabel";
// import { OnboardingFormData, FitnessLevel } from "@/types/profile";
import {
  OnboardingFormDataType,
  FitnessLevelStepType,
} from "@/types/profile.types";

import { RadioOption } from "@/features/dashboard/client/profile/Options/RadioOption";

import { FITNESS_LEVELS } from "@/lib/data";
import z from "zod";

type Updater = (patch: Partial<OnboardingFormDataType>) => void;
// ─── Step: Fitness ────────────────────────────────────────────────────────────

interface FitnessStepProps {
  fitnessLevel: FitnessLevelStepType | null;
  update: Updater;
  errors: Partial<Record<string, string>>;
  clearError: (field: keyof OnboardingFormDataType) => void;
}

export function FitnessStep({
  fitnessLevel,
  update,
  errors,

  clearError,
}: FitnessStepProps) {
  function setFitnessLevel(level: FitnessLevelStepType) {
    update({ fitnessLevel: level });
    clearError("fitnessLevel");
  }
  return (
    <div>
      {/* <PanelTitle>What's your fitness level?</PanelTitle> */}
      <PanelSub>
        {/* Be honest — there's no wrong answer. Your coach will meet you exactly
        where you are. */}
        Choose one
      </PanelSub>
      {/* <SelectLabel>Choose one</SelectLabel> */}
      {errors.fitnessLevel && (
        <p className="text-xs text-red-500">{errors.fitnessLevel}</p>
      )}
      <div className="flex flex-col gap-2.5">
        {FITNESS_LEVELS.map((level) => (
          <RadioOption
            key={level.value}
            label={level.label}
            description={level.description}
            selected={fitnessLevel === level.value}
            onSelect={() => setFitnessLevel(level.value)}
            // onBlur={(val) => validateField(HabitsStepSchema, "sleepQuality", val)}
          />
        ))}
      </div>
    </div>
  );
}

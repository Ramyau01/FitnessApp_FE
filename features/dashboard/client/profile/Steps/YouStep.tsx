"use client";
import z from "zod";
import { YouStepSchema } from "@/types/schemas/YouStepSchema";
import { PanelSub } from "./PanelSub";
import { OnboardingFormDataType } from "@/types/profile.types";
import { DatePickerOption } from "@/features/dashboard/client/profile/Options/Age";
import { GenderSelectOption } from "@/features/dashboard/client/profile/Options/GenderSelectOption";
import { WeightInputOption } from "@/features/dashboard/client/profile/Options/Weight";
import { HeightInputOption } from "@/features/dashboard/client/profile/Options/Height";

type Updater = (patch: Partial<OnboardingFormDataType>) => void;

// ─── Step: You ────────────────────────────────────────────────────────────────

interface YouStepProps {
  age: number | null;
  gender: string | null;
  height: number | null;
  weight: number | null;
  update: Updater;
  errors: Partial<Record<string, string>>;
  validateField: (
    schema: z.ZodObject<z.ZodRawShape>,
    field: string,
    value: unknown
  ) => void;
}

export function YouStep({
  age,
  gender,
  height,
  weight,
  update,
  errors,
  validateField,
}: YouStepProps) {
  return (
    <div>
      {/* <PanelTitle>Tell us about yourself</PanelTitle> */}
      <PanelSub>
        Tell us about yourself — this helps us personalize your experience.
      </PanelSub>

      {/* <SelectLabel>Height</SelectLabel> */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3">
        {
          <HeightInputOption
            value={height}
            onChange={(val) => update({ height: val })}
            onBlur={(val) => validateField(YouStepSchema, "height", val)}
            error={errors.height}
          />
        }
      </div>

      {/* <SelectLabel>Weight</SelectLabel> */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3">
        {
          <WeightInputOption
            value={weight}
            onChange={(val) => update({ weight: val })}
            onBlur={(val) => validateField(YouStepSchema, "weight", val)}
            error={errors.weight}
          />
        }
      </div>

      {/* <SelectLabel>Gender</SelectLabel> */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3">
        {
          <GenderSelectOption
            value={gender}
            onChange={(val) => update({ gender: val })}
            onBlur={(val) => validateField(YouStepSchema, "gender", val)}
            error={errors.gender}
          />
        }
      </div>
      {/* <SelectLabel>Age</SelectLabel> */}
      <div className="flex flex-col gap-2.5 mt-4 mb-3">
        {
          <DatePickerOption
            value={age}
            onChange={(val) => update({ age: val })}
            onBlur={(val) => validateField(YouStepSchema, "age", val)}
            error={errors.age}
          />
        }
      </div>
    </div>
  );
}

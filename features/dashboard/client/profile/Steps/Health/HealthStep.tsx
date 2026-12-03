"use client";
import { PanelTitle } from "../PanelTitle";
import { PanelSub } from "../PanelSub";
// import { OnboardingFormData, YesNoDetail } from "@/types/profile";
import { OnboardingFormDataType, YesNoDetailType } from "@/types/profile.types";
import { cn } from "@/lib/utils";
import { RadioOption } from "@/features/dashboard/client/profile/Options/RadioOption";
//data
import { HEALTH_QUESTIONS } from "./questions";
import z from "zod";
import { YesNoDetailSchema } from "@/types/schemas/YesNoDetailSchema";
type Updater = (patch: Partial<OnboardingFormDataType>) => void;

// ─── Step: Health ────────────────────────────────────────────────────────────────
const FIELD_MAP: Record<string, keyof OnboardingFormDataType> = {
  medical_condition: "medicalConditions",
  recent_recovery: "recentRecovery",
  injuries: "injuries",
  surgeries: "surgeries",
  family_history: "familyHistory",
  medical_checkup: "lastCheckup",
};

interface HealthStepProps {
  medicalConditions: YesNoDetailType | null; // yes/no + description
  recentRecovery: YesNoDetailType | null;
  injuries: YesNoDetailType | null;
  surgeries: YesNoDetailType | null;
  familyHistory: YesNoDetailType | null;
  lastCheckup: YesNoDetailType | null;
  update: Updater;
  errors: Partial<Record<string, string>>;
  validateObject: (
    schema: z.ZodObject<z.ZodRawShape>,
    field: string,
    value: unknown
  ) => void;
  clearError: (field: keyof OnboardingFormDataType) => void;
}

export function HealthStep({
  medicalConditions,
  recentRecovery,
  injuries,
  surgeries,
  familyHistory,
  lastCheckup,
  update,
  errors,
  validateObject,
  clearError,
}: HealthStepProps) {
  // current values keyed by question id
  const values: Record<string, YesNoDetailType | null> = {
    medical_condition: medicalConditions,
    recent_recovery: recentRecovery,
    injuries: injuries,
    surgeries: surgeries,
    family_history: familyHistory,
    medical_checkup: lastCheckup,
  };
  console.log("medicalConditions:", medicalConditions);
  console.log("recentRecovery:", recentRecovery);
  console.log("injuries:", injuries);
  console.log("surgeries:", surgeries);
  console.log("familyHistory:", familyHistory);
  console.log("lastCheckup:", lastCheckup);
  const setRadio = (questionId: string, value: "yes" | "no") => {
    const field = FIELD_MAP[questionId];
    update({
      [field]: {
        value: value === "yes",
        detail: value === "no" ? "" : values[questionId]?.detail ?? "",
      },
    });
    // clear error when switching back to No
    if (value === "no") clearError(field);
  };
  const setDetail = (questionId: string, detail: string) => {
    const field = FIELD_MAP[questionId];
    update({
      [field]: {
        value: true,
        detail,
      },
    });
  };

  const handleDetailBlur = (questionId: string) => {
    const field = FIELD_MAP[questionId];
    validateObject(YesNoDetailSchema, field, values[questionId]);
  };

  return (
    <div>
      {/* <PanelTitle>Health Screening</PanelTitle> */}
      {/* <PanelSub>
        A few quick details — this helps us personalize your experience.
      </PanelSub> */}
      {/* <div className="flex flex-col gap-2.5 overflow-y-auto max-h-80 "> */}
      {HEALTH_QUESTIONS.map((question, i) => {
        const current = values[question.id];
        const isYes = current?.value === true;

        return (
          <div key={question.id} className="flex flex-col gap-2">
            {/* Question text */}
            <p className="text-sm leading-relaxed text-foreground ">
              {i + 1}. {question.text}
            </p>

            {/* Radio options */}
            <div className="flex gap-2">
              <RadioOption
                label="No"
                selected={!isYes}
                onSelect={() => setRadio(question.id, "no")}
              />
              <RadioOption
                label="Yes"
                selected={isYes}
                onSelect={() => setRadio(question.id, "yes")}
              />
            </div>
            {errors[FIELD_MAP[question.id]] && (
              <p className="text-xs text-red-500">
                {errors[FIELD_MAP[question.id]]}
              </p>
            )}

            {/* Detail textarea — only when yes */}
            {isYes && (
              <div className="flex flex-col gap-1.5">
                <p className="text-xs text-muted-foreground">
                  {question.detail}
                </p>
                <textarea
                  value={current?.detail ?? ""}
                  onChange={(e) => setDetail(question.id, e.target.value)}
                  onBlur={() => handleDetailBlur(question.id)}
                  placeholder="Add details here..."
                  rows={3}
                  className="h-10 w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            )}
          </div>
        );
      })}
      {/* </div> */}
    </div>
  );
}

import { z } from "zod";
import { OnboardingFormSchema } from "./schemas/OnboardingFormSchema";
import { YouStepSchema } from "./schemas/YouStepSchema";
import { YesNoDetailSchema } from "./schemas/YesNoDetailSchema";
import { GoalsStepSchema } from "./schemas/Goals";
import { FitnessLevelStepSchema } from "./schemas/fitnessLevels";
import { WorkoutPreferenceStepSchema } from "./schemas/workoutPreference";
import { HabitsStepSchema } from "./schemas/Habits";
import { healthStepSchema } from "./schemas/Health";
import { GoalEnum } from "./schemas/OnboardingFormSchema";

// ─── Types derived from schema ────────────────────────────────────────────────

export type YesNoDetailType = z.infer<typeof YesNoDetailSchema>;
export type YouStepType = z.infer<typeof YouStepSchema>;

export type GoalValue = z.infer<typeof GoalEnum>;
export type GoalStepType = z.infer<typeof GoalsStepSchema>["goals"];
export type FitnessLevelStepType = z.infer<
  typeof FitnessLevelStepSchema
>["fitnessLevel"];
export type WorkoutPreferenceStepType = z.infer<
  typeof WorkoutPreferenceStepSchema
>;
export type OnboardingFormDataType = z.infer<typeof OnboardingFormSchema>;
export type HabitsStepType = z.infer<typeof HabitsStepSchema>;

export type YouStepErrors = Partial<
  Record<keyof z.infer<typeof YouStepSchema>, string>
>;

export type GoalsStepErrors = Partial<
  Record<keyof z.infer<typeof GoalsStepSchema>, string>
>;

export type Step = "you" | "health" | "habits" | "fitness" | "goals";
//an array called STEPS with exact string values - "goals" | "you" | "fitness" | "coaches"
export const STEPS: Step[] = ["you", "health", "habits", "fitness", "goals"];
export const STEP_LABELS: Record<Step, string> = {
  you: "You",
  health: "Health",
  habits: "Habits",
  fitness: "Fitness",
  goals: "Goals",
};

export const STEP_SCHEMA_MAP = {
  goals: GoalsStepSchema,
  you: YouStepSchema,
  health: healthStepSchema,
  habits: HabitsStepSchema,
  fitness: FitnessLevelStepSchema,
} satisfies Record<Step, z.ZodObject<Record<string, z.ZodTypeAny>>>;

// ─── Initial data ─────────────────────────────────────────────────────────────
const DEFAULT_NO: YesNoDetailType = { value: false, detail: "" };
export const INITIAL_DATA: OnboardingFormDataType = {
  age: null,
  height: null,
  weight: null,
  gender: null,

  medicalConditions: DEFAULT_NO,
  recentRecovery: DEFAULT_NO,
  injuries: DEFAULT_NO,
  surgeries: DEFAULT_NO,
  familyHistory: DEFAULT_NO,
  lastCheckup: DEFAULT_NO,

  tobaccoAlcohol: null,
  sleepHours: null,
  sleepQuality: null,
  stressLevel: null,

  hasHeartCondition: null,
  hasChestPain: null,
  hasDizziness: null,
  hasChronicCondition: null,
  hasBoneJointIssue: null,
  needsMedicalSupervision: null,
  lastExercise: null,
  workoutPreference: null,
  goals: [],
  fitnessLevel: null,
};

export interface BriefItem {
  title: string;
  note: string;
}

export interface AIOnboardingSummaryType {
  exercise_considerations: BriefItem[];
  training_recommendations: BriefItem[];
  risks: BriefItem[];
  training_priorities: BriefItem[];
  safety_precautions: BriefItem[];
  missing_information: BriefItem[];
  trainer_notes: BriefItem[];
  overall_summary: string;
}

export interface ClientProfileRead {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string | null;
  onboarding_answers: OnboardingFormDataType;
  ai_summary: AIOnboardingSummaryType;
  created_at: string;
  updated_at: string | null;
}

// z.infer<typeof YouStepSchema>
//gives you
// {
//   age: number;
//   height: number;
//   weight: number;
//   gender: string;
// }
// keyof z.infer<typeof YouStepSchema>
// gives you:
//"age" | "height" | "weight" | "gender"

// Record<keyof z.infer<typeof BasicsSchema>, string>;
// gives you:
// {
//   age: string;
//   height: string;
//   weight: string;
//   gender: string;
// }
// Partial<Record<...>> - Makes every key optional — because not every field will have an error at once

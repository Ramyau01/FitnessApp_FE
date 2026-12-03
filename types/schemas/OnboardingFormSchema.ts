import { z } from "zod";
import { YesNoDetailSchema } from "./YesNoDetailSchema";

export const GoalEnum = z.enum([
  "lose-weight",
  "tone-muscle",
  "build-strength",
  "endurance",
  "mobility",
  "general",
]);

export const fitnessLevelsEnum = z.enum([
  "beginner",
  "intermediate",
  "advanced",
  "athlete",
]);

export const workoutPreferenceEnum = z.enum([
  "Bodyweight Training",
  "Gym - Machine-Based Training",
  "Gym - Free Weights (Dumbbells & Barbells)",
  "Home - Weight Training",
]);

export const requiredNumber = (label: string) =>
  z.coerce.number({
    error: (issue) =>
      issue.input === undefined || issue.input === ""
        ? `${label} is required`
        : `${label} must be a number`,
  });

export const OnboardingFormSchema = z.object({
  // Basics
  age: requiredNumber("Age")
    .min(13, "Must be at least 13")
    .max(100, "Please enter a valid age")
    .nullable(),
  height: requiredNumber("Height")
    .min(100, "Height seems too low")
    .max(250, "Height seems too high")
    .nullable(),
  weight: requiredNumber("Weight")
    .min(30, "Weight seems too low")
    .max(300, "Weight seems too high")
    .nullable(),
  gender: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Please select a gender"
          : "Invalid selection",
    })
    .min(1, "Please select a gender")
    .nullable(),
  // Medical
  medicalConditions: YesNoDetailSchema.nullable(),
  recentRecovery: YesNoDetailSchema.nullable(),
  injuries: YesNoDetailSchema.nullable(),
  surgeries: YesNoDetailSchema.nullable(),
  familyHistory: YesNoDetailSchema.nullable(),
  lastCheckup: YesNoDetailSchema.nullable(),

  // Lifestyle
  tobaccoAlcohol: z.string().nullable(),
  sleepHours: z.number().min(1).max(24).nullable(),
  sleepQuality: z.string().nullable(),
  stressLevel: z.number().min(1).max(10).nullable(),

  // PAR-Q
  hasHeartCondition: z.boolean().nullable(),
  hasChestPain: z.boolean().nullable(),
  hasDizziness: z.boolean().nullable(),
  hasChronicCondition: z.boolean().nullable(),
  hasBoneJointIssue: z.boolean().nullable(),
  needsMedicalSupervision: z.boolean().nullable(),

  // Preferences
  lastExercise: z.string().nullable(),
  workoutPreference: workoutPreferenceEnum.nullable(),
  goals: z.array(GoalEnum),
  // Fitness
  fitnessLevel: fitnessLevelsEnum.nullable(),
});

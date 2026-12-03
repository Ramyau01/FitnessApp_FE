import {
  OnboardingFormSchema,
  fitnessLevelsEnum,
} from "./OnboardingFormSchema";

export const FitnessLevelStepSchema = OnboardingFormSchema.pick({
  fitnessLevel: true,
}).extend({
  fitnessLevel: fitnessLevelsEnum, // non-nullable = required
});

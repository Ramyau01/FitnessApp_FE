import {
  OnboardingFormSchema,
  workoutPreferenceEnum,
} from "./OnboardingFormSchema";

export const WorkoutPreferenceStepSchema = OnboardingFormSchema.pick({
  workoutPreference: true,
}).extend({
  workoutPreference: workoutPreferenceEnum,
});

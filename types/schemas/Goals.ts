import { z } from "zod";
import { OnboardingFormSchema, GoalEnum } from "./OnboardingFormSchema";

export const GoalsStepSchema = OnboardingFormSchema.pick({
  goals: true,
}).extend({
  goals: z.array(GoalEnum).min(1, "Please select at least one goal"),
});

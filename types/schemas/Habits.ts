import { z } from "zod";
import { OnboardingFormSchema } from "./OnboardingFormSchema";

export const HabitsStepSchema = OnboardingFormSchema.pick({
  tobaccoAlcohol: true,
  sleepHours: true,
  sleepQuality: true,
  stressLevel: true,
}).extend({
  tobaccoAlcohol: z.string().min(1, "Please select an option"),
  sleepHours: z
    .number({ error: () => "Please select sleep hours" })
    .min(1)
    .max(24),
  sleepQuality: z.string().min(1, "Please select sleep quality"),
  stressLevel: z
    .number({ error: () => "Please rate your stress level" })
    .min(1)
    .max(10),
});

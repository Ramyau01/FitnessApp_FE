import { OnboardingFormSchema } from "./OnboardingFormSchema";

export const healthStepSchema = OnboardingFormSchema.pick({
  medicalConditions: true,
  recentRecovery: true,
  injuries: true,
  surgeries: true,
  familyHistory: true,
  lastCheckup: true,
});

import { z } from "zod";
import { OnboardingFormSchema } from "./OnboardingFormSchema";
import { requiredNumber } from "./OnboardingFormSchema";

//this schema is used for validation when continue button is clicked, it doesnt allow null values

export const YouStepSchema = OnboardingFormSchema.pick({
  age: true,
  height: true,
  weight: true,
  gender: true,
}).extend({
  age: requiredNumber("Age")
    .min(13, "Must be at least 13")
    .max(100, "Please enter a valid age"),

  height: requiredNumber("Height")
    .min(100, "Height seems too low")
    .max(250, "Height seems too high"),

  weight: requiredNumber("Weight")
    .min(30, "Weight seems too low")
    .max(300, "Weight seems too high"),

  gender: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Please select a gender"
          : "Invalid selection",
    })
    .min(1, "Please select a gender"),
});

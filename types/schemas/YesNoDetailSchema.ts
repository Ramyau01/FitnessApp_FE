import { z } from "zod";
export const YesNoDetailSchema = z
  .object({
    value: z.boolean(),
    detail: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.value && data.detail.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["detail"],
        message: "Please provide details",
      });
    }
  });

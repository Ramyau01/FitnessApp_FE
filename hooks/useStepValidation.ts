import { useState } from "react";
import { z } from "zod";

type Errors<T> = Partial<Record<keyof T, string>>;

export function useStepValidation<T extends Record<string, unknown>>() {
  // schema: z.ZodType<T>;
  const [errors, setErrors] = useState<Errors<T>>({});

  // call on onBlur per field
  const validateField = <T extends z.ZodObject>(
    //schema: T,
    schema: z.ZodObject<z.ZodRawShape>,
    // field: keyof z.infer<T>,
    field: string,
    value: unknown
  ) => {
    const picked = schema.pick({ [field]: true });
    const result = z.safeParse(picked, { [field]: value });

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid value";
      setErrors((prev) => ({ ...prev, [field]: message }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // for nested objects (YesNoDetail)
  // for nested objects (YesNoDetail)
  const validateObject = (
    schema: z.ZodTypeAny,
    field: string,
    value: unknown
  ) => {
    const result = z.safeParse(schema, value);
    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid value";
      setErrors((prev) => ({ ...prev, [field]: message }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // call on step Next button
  const validateAll = (schema: z.ZodObject, data: unknown): boolean => {
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Errors<T> = {};
      result.error.issues.forEach((e) => {
        const field = e.path[0] as keyof T;
        if (!fieldErrors[field]) fieldErrors[field] = e.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const clearError = (field: keyof T) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  return { errors, validateField, validateAll, clearError, validateObject };
}

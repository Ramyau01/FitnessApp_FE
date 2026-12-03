"use client";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldGroup,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { use, useState, useTransition } from "react";
import { saveTrainerProfile } from "./action";
import { Spinner } from "@/components/ui/spinner";
import { useDebouncedCallback } from "use-debounce";
import { validateSlug } from "@/lib/api/slug";

interface SignUpCompleteFormProps {
  firstName: string | null;
  lastName: string | null;
}

const SignUpCompleteForm = ({
  firstName,
  lastName,
}: SignUpCompleteFormProps) => {
  const [slug, setSlug] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const debouncedCheck = useDebouncedCallback(async (value: string) => {
    const response = await validateSlug(value);
    if ("exists" in response) {
      setStatus(response.exists ? "taken" : null);
      setError(response.exists ? "This name is already taken" : "");
    } else {
      //handle this with error handling
      setStatus(null);
      setError(response.error);
    }
  }, 500);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setSlug(value.toLowerCase());
    setStatus(null);

    if (!value.trim()) {
      setError("Business name is required");
      debouncedCheck.cancel();
      return;
    }
    if (!/^[a-zA-Z]+$/.test(value)) {
      setError("Business name can only contain letters");
      debouncedCheck.cancel();
      return;
    }
    setError(null);
    debouncedCheck(value); // debounce API call
  }

  const handleSubmit = () => {
    startTransition(async () => {
      const { error } = await saveTrainerProfile(slug);
      if (error) {
        setError(error);
      }
      // on success, the server action calls redirect() so nothing needed here
    });
  };

  return (
    <div className="flex">
      <div>
        <p>Start Your Free 30-Day Trial </p>
        <p className="text-center mt-4">
          3x your client engagement with the #1 coaching app for personal
          trainers. No credit card required.
        </p>
        <p>
          Hello {firstName} {lastName}!
        </p>
        <form action={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="input-field-businessname">
                Your Business Name
              </FieldLabel>
              <Input
                id="input-field-businessname"
                type="text"
                value={slug}
                onChange={handleChange}
              />
              <FieldDescription>
                {status === "taken"
                  ? "Choose a unique business name for your account. It will be used in the URL"
                  : slug
                  ? `${slug} is reserved for you — you can change it later in settings`
                  : "Choose a unique business name for your account. It will be used in the URL"}
              </FieldDescription>
              {error && (
                <p className="text-sm text-red-500 mt-1" aria-live="polite">
                  {error}
                </p>
              )}
            </Field>

            <Field orientation="horizontal">
              <Button type="submit" disabled={isPending}>
                {isPending && (
                  <Spinner className="h-4 w-4 animate-spin"></Spinner>
                )}
                {isPending ? "Creating..." : "Create my Account"}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
};
export default SignUpCompleteForm;

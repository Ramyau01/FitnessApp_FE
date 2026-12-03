"use client";

import { useState } from "react";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepIndicator } from "@/features/dashboard/client/profile/StepIndicator";
import { GoalsStep } from "@/features/dashboard/client/profile/Steps/GoalsStep";
import { YouStep } from "@/features/dashboard/client/profile/Steps/YouStep";
import { FitnessStep } from "@/features/dashboard/client/profile/Steps/FitnessStep";
import { APIError } from "@/lib/api/fastapi_client";
import { clientsAPI } from "@/lib/api/clients_main";
import { useAuth } from "@clerk/nextjs";
import {
  STEPS,
  type Step,
  type OnboardingFormDataType,
} from "@/types/profile.types";
import { cn } from "@/lib/utils";
import { INITIAL_DATA } from "@/types/profile.types";
import { HealthStep } from "@/features/dashboard/client/profile/Steps/Health/HealthStep";
import { LifestyleStep } from "@/features/dashboard/client/profile/Steps/Habits/LifestyleStep";

import { useStepValidation } from "@/hooks/useStepValidation";
import { STEP_SCHEMA_MAP } from "@/types/profile.types";

const OnboardingForm = ({
  clientid,
}: // token,
{
  clientid: string;
  // token: string | null;
}) => {
  const [currentStep, setCurrentStep] = useState<Step>("you");
  const [formData, setFormData] =
    useState<OnboardingFormDataType>(INITIAL_DATA);
  const { getToken } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // get schema for current step — undefined if step has no validation
  const currentSchema = STEP_SCHEMA_MAP[currentStep];
  const { errors, validateField, validateAll, clearError, validateObject } =
    useStepValidation<OnboardingFormDataType>();

  const currentIndex = STEPS.indexOf(currentStep);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === STEPS.length - 1;

  const update = (patch: Partial<OnboardingFormDataType>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const next = async () => {
    if (currentSchema) {
      console.log("the current schema", currentSchema);
      const isValid = validateAll(currentSchema, formData);
      if (!isValid) {
        console.log("some fields in the habit form are not filled", errors);
        return;
      }
    }
    if (!isLast) {
      setCurrentStep(STEPS[currentIndex + 1]);
      return;
    }
    // if (!token) {
    //   redirect("/error");
    //   return;
    // }
    if (error) {
      redirect("/error");
      return;
    }
    try {
      setIsSubmitting(true);
      setError(false);
      console.log(
        JSON.stringify(
          {
            onboarding_answers: formData,
          },
          null,
          2
        )
      );
      const payload = {
        onboarding_answers: formData,
      };
      const token = await getToken(); // fresh token every time
      await clientsAPI.saveClientProfile(payload, clientid, token);
      setSubmitted(true);
    } catch (err) {
      console.log("OnboardingForm| Error:", err);
      if (err instanceof APIError) {
        setError(true);
        redirect("/error");
        // } else {
        //   setError("Something went wrong");
        // }
      } else {
        setError(true);
      }
      return;
    } finally {
      setIsSubmitting(false);
    }
  };

  const back = () => {
    if (!isFirst) setCurrentStep(STEPS[currentIndex - 1]);
  };

  if (submitted) {
    // if (!client || client.clerk_user_id !== userId) redirect("/error");
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-6">
          <PartyPopper className="w-6 h-6 text-red-700" />
        </div>
        <h2 className="text-2xl font-medium mb-2">You're all set!</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
          Your coach has been notified and will reach out within 24 hours to
          schedule your first session.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4 py-8">
      <StepIndicator currentStep={currentStep} />

      {/* Step content */}
      <div className="max-h-85 overflow-y-auto">
        {currentStep === "goals" && (
          <GoalsStep
            goals={formData.goals}
            update={update}
            errors={errors}
            clearError={clearError}
          />
        )}
        {currentStep === "you" && (
          <YouStep
            age={formData.age}
            gender={formData.gender}
            height={formData.height}
            weight={formData.weight}
            // ageRange={formData.ageRange}
            update={update}
            errors={errors}
            validateField={validateField}
          />
        )}
        {currentStep === "health" && (
          <HealthStep
            medicalConditions={formData.medicalConditions}
            recentRecovery={formData.recentRecovery}
            injuries={formData.injuries}
            surgeries={formData.surgeries}
            familyHistory={formData.familyHistory}
            lastCheckup={formData.lastCheckup}
            update={update}
            errors={errors}
            validateObject={validateObject}
            clearError={clearError}
          />
        )}
        {currentStep === "habits" && (
          <LifestyleStep
            tobaccoAlcohol={formData.tobaccoAlcohol}
            sleepHours={formData.sleepHours}
            sleepQuality={formData.sleepQuality}
            stressLevel={formData.stressLevel}
            update={update}
            errors={errors}
            validateField={validateField}
            clearError={clearError}
          />
        )}
        {currentStep === "fitness" && (
          <FitnessStep
            fitnessLevel={formData.fitnessLevel}
            update={update}
            errors={errors}
            clearError={clearError}
          />
        )}
        {/* {currentStep === "coaches" && (
          <CoachesStep coachId={formData.coachId} update={update} />
        )} */}
      </div>

      {/* Navigation */}
      <div
        className={cn(
          "flex items-center mt-6 gap-3",
          isFirst ? "justify-end" : "justify-between"
        )}
      >
        {!isFirst && (
          <Button variant="ghost" onClick={back} className="gap-1.5 px-3">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        )}

        <Button
          onClick={next}
          disabled={isSubmitting}
          className="gap-1.5 bg-linear-to-r from-red-900 to-red-600 hover:from-red-800 hover:to-red-500 text-white border-0"
        >
          {/* {isLast ? "Get started" : "Continue"} */}
          {isSubmitting ? "Saving..." : "Continue"}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
export default OnboardingForm;

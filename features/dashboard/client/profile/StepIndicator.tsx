"use client";

import { Check } from "lucide-react";
import { STEPS, STEP_LABELS, type Step } from "@/types/profile.types";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: Step;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentIndex = STEPS.indexOf(currentStep);

  return (
    <div className="flex items-start justify-center w-full mb-10">
      {STEPS.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;

        return (
          <div
            key={step}
            className="flex-1 flex flex-col items-center relative"
          >
            {/* Connector line */}
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "absolute top-2.75 left-1/2 w-full h-[1.5px] transition-colors duration-300",
                  isCompleted ? "bg-red-700" : "bg-border"
                )}
              />
            )}

            {/* Dot */}
            <div
              className={cn(
                "relative z-10 w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all duration-200 bg-background",
                isActive && "border-red-700",
                isCompleted && "border-red-700 bg-red-700",
                !isActive && !isCompleted && "border-border"
              )}
            >
              {isCompleted ? (
                <Check className="w-3 h-3 text-white stroke-3" />
              ) : (
                <div
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors duration-200",
                    isActive ? "bg-red-700" : "bg-transparent"
                  )}
                />
              )}
            </div>

            {/* Label */}
            <span
              className={cn(
                "mt-2 text-xs transition-colors duration-200 text-center",
                isActive && "text-red-700 font-medium",
                isCompleted && "text-muted-foreground",
                !isActive && !isCompleted && "text-muted-foreground"
              )}
            >
              {STEP_LABELS[step]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

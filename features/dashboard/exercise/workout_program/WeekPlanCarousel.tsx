"use client";

import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import WeekPlan from "../../trainer/workout_program/components/WeekPlan";
import {
  WorkoutPlanResponse,
  SectionKey,
  WorkoutPlanCreateRequest,
} from "@/types/workoutProgram";
import CarouselClickableCard from "@/features/dashboard/exercise/workout_program/CarouselClickableCard";
import { EmptyPlanCard } from "@/features/dashboard/exercise/workout_program/EmptyPlanCard";
import { EmptyWeekPlan } from "@/features/dashboard/exercise/workout_program/EmptyWeekPlan";
import { EmptyCarouselSkeleton } from "./EmptyCarouselSkeleton";
import { WorkoutDraftResponse } from "@/types/workoutDraft";
import { set } from "zod";

export function WorkoutPlanCarousel({
  plans,
  section_drafts,
  weekId,
  isPlanMutationPending,
  onAddPlan,
  // onDeletePlan,
  onOpenBuilder,
  onDeleteDraft,
  base,
}: {
  plans: WorkoutPlanResponse[];
  section_drafts: WorkoutDraftResponse[];
  onAddPlan: (
    payload: WorkoutPlanCreateRequest
  ) => Promise<WorkoutPlanResponse>;
  weekId: string;
  isPlanMutationPending: boolean;
  // onDeletePlan: (planId: string) => void;
  onOpenBuilder: (section: SectionKey) => void;
  onDeleteDraft: (id: string) => Promise<void>;
  base: string;
}) {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const selectedPlan =
    plans.find((plan) => plan.id === selectedPlanId) ?? plans[0];
  const activePlanId = selectedPlan?.id ?? null;
  const [mutationError, setMutationError] = useState<string | null>(null);

  async function addPlan(payload: WorkoutPlanCreateRequest) {
    if (isPlanMutationPending) return;
    setMutationError(null);
    try {
      const newPlan = await onAddPlan(payload);
      setSelectedPlanId(newPlan.id);
    } catch (error) {
      setMutationError(
        error instanceof Error ? error.message : "Failed to add plan:"
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:p-6 bg-slate-50 rounded-2xl">
      <div>
        <h2 className="text-xl font-semibold">Workout plans </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {plans.length === 0
            ? "Create a plan to get started."
            : "Select a plan to view its workout structure."}
        </p>
      </div>
      {mutationError && (
        <p role="alert" className="text-sm text-destructive">
          {mutationError}
        </p>
      )}

      {plans.length === 0 ? (
        <>
          <EmptyCarouselSkeleton></EmptyCarouselSkeleton>
          {/* <EmptyPlanCard /> */}
          <EmptyWeekPlan
            onOpenBuilder={onOpenBuilder}
            section_drafts={section_drafts}
            onDeleteDraft={onDeleteDraft}
            base={base}
          />
        </>
      ) : (
        <>
          <div>
            {plans.length === 1 ? (
              <CarouselClickableCard
                setSelectedPlanId={setSelectedPlanId}
                isSelected={plans[0].id === activePlanId}
                plan={plans[0]}
              ></CarouselClickableCard>
            ) : (
              <Carousel
                opts={{ align: "start" }}
                className="w-full px-10 sm:px-12"
              >
                <CarouselContent>
                  {plans.map((plan) => (
                    <CarouselItem
                      key={plan.id}
                      className="basis-[88%] sm:basis-1/2 lg:basis-1/3 "
                    >
                      <CarouselClickableCard
                        setSelectedPlanId={setSelectedPlanId}
                        isSelected={plan.id === activePlanId}
                        plan={plan}
                      ></CarouselClickableCard>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
              </Carousel>
            )}
          </div>
        </>
      )}
    </div>
  );
}

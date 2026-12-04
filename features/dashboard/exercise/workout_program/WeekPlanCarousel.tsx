"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  WorkoutPlanResponse,
  WorkoutPlanCreateRequest,
} from "@/types/workoutProgram";
import CarouselClickableCard from "@/features/dashboard/exercise/workout_program/CarouselClickableCard";
import { EmptyPlanCard } from "@/features/dashboard/exercise/workout_program/EmptyPlanCard";
import { EmptyWeekPlan } from "@/features/dashboard/exercise/workout_program/EmptyWeekPlan";
import { EmptyCarouselSkeleton } from "./EmptyCarouselSkeleton";
import { WorkoutDraftResponse } from "@/types/workoutDraft";

export function WorkoutPlanCarousel({
  weekId,
  plans,
  // section_drafts,
  selectedPlanId,
  onSelectPlan,
  isPlanMutationPending,
  onAddPlan,
}: // onDeletePlan,
// onOpenBuilder,
// onDeleteDraft,
// base,
{
  weekId: string;
  plans: WorkoutPlanResponse[];
  onSelectPlan: (planId: string) => void;
  // section_drafts: WorkoutDraftResponse[];
  onAddPlan: (
    payload: WorkoutPlanCreateRequest
  ) => Promise<WorkoutPlanResponse>;
  selectedPlanId: string | null;
  isPlanMutationPending: boolean;
  // onDeletePlan: (planId: string) => void;
  // onOpenBuilder: (section: SectionKey) => void;
  // onDeleteDraft: (id: string) => Promise<void>;
  // base: string;
}) {
  // const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  // const selectedPlan =
  //   plans.find((plan) => plan.id === selectedPlanId) ?? plans[0];
  // const activePlanId = selectedPlan?.id ?? null;
  const [mutationError, setMutationError] = useState<string | null>(null);

  async function addPlan() {
    if (isPlanMutationPending) return;
    setMutationError(null);
    try {
      //call the mutation function to add the new plan , passing the weekId as the payload of type WorkoutPlanCreateRequest
      await onAddPlan({ week_id: weekId });
    } catch (error) {
      setMutationError(
        error instanceof Error ? error.message : "Failed to add plan:"
      );
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:p-6 bg-slate-50 rounded-2xl">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Workout plans</h2>

          <Button
            type="button"
            variant="outline"
            onClick={addPlan}
            disabled={isPlanMutationPending}
          >
            <Plus className="size-4" />
            {isPlanMutationPending ? "Adding..." : "Add Plan"}
          </Button>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">
          {plans.length === 0
            ? "Create a plan to get started."
            : "Select a plan to view its workout structure."}
        </p>
      </div>

      {plans.length === 0 ? (
        <>
          <EmptyCarouselSkeleton></EmptyCarouselSkeleton>
          {/* <EmptyPlanCard /> */}
          {/* <EmptyWeekPlan
            onOpenBuilder={onOpenBuilder}
            section_drafts={section_drafts}
            onDeleteDraft={onDeleteDraft}
            base={base}
          /> */}
        </>
      ) : (
        <>
          <div>
            {plans.length === 1 ? (
              <CarouselClickableCard
                onSelectPlan={onSelectPlan}
                isSelected={plans[0].id === selectedPlanId}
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
                        onSelectPlan={onSelectPlan}
                        isSelected={plan.id === selectedPlanId}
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

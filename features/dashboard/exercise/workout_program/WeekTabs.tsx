"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkoutPlanCarousel } from "@/features/dashboard/exercise/workout_program/WeekPlanCarousel";
import { workoutPlans, Exercise, Plan } from "@/types/workoutProgram";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
type Week = { id: string; label: string; plans: Plan[] };

const newExercise = (): Exercise => ({
  id: crypto.randomUUID(),
  name: "",
  detail: "Add workout details here",
  sets: "3",
  reps: "10",
});

const newPlan = (n: number): Plan => ({
  id: crypto.randomUUID(),
  name: `Workout ${n}`,
  //   exercise: [newExercise()],
  description: "Add description here",
  warmup: [newExercise()],
  mainWorkout: [newExercise()],
  stretch: [newExercise()],
});

const newWeek = (n: number): Week => ({
  id: crypto.randomUUID(),
  label: `Week ${n}`,
  plans: [newPlan(1)],
});

const WeekTabs = () => {
  const [weeks, setWeeks] = useState<Week[]>(() => [1, 2, 3, 4].map(newWeek));
  const [activeId, setActiveId] = useState(() => weeks[0].id);
  const [pendingDelete, setPendingDelete] = useState<{
    weekId: string;
    plan: Plan;
    otherWeeks: number;
  } | null>(null);

  const addWeek = () => {
    const week = newWeek(weeks.length + 1);
    setWeeks([...weeks, week]);
    setActiveId(week.id);
  };

  const deleteWeek = (id: string) => {
    if (weeks.length === 1) return;
    const index = weeks.findIndex((w) => w.id === id);
    const remaining_weeks = weeks
      .filter((w) => w.id !== id)
      .map((w, i) => ({ ...w, label: `Week ${i + 1}` }));
    setWeeks(remaining_weeks);

    // If the active tab was deleted, select its neighbor
    if (id === activeId) {
      setActiveId(remaining_weeks[Math.max(0, index - 1)].id);
    }
  };
  /** Remove a plan from this week only. */
  const deletePlanInWeek = (weekId: string, planId: string) =>
    setWeeks((prev) =>
      prev.map((w) =>
        w.id === weekId
          ? { ...w, plans: w.plans.filter((p) => p.id !== planId) }
          : w
      )
    );
  /** Remove a plan from every week that has it. */
  const deletePlanEverywhere = (planId: string) =>
    setWeeks((prev) =>
      prev.map((w) => ({ ...w, plans: w.plans.filter((p) => p.id !== planId) }))
    );

  /** Ask only if the plan also exists in another week. */
  const requestDeletePlan = (weekId: string, planId: string) => {
    const plan = weeks
      .find((w) => w.id === weekId)
      ?.plans.find((p) => p.id === planId);
    if (!plan) return;

    const otherWeeks = weeks.filter(
      (w) => w.id !== weekId && w.plans.some((p) => p.id === planId)
    ).length;

    if (otherWeeks === 0) {
      deletePlanInWeek(weekId, planId);
    } else {
      setPendingDelete({ weekId, plan, otherWeeks });
    }
  };

  return (
    <>
      <Tabs value={activeId} onValueChange={setActiveId} className="w-full">
        <TabsList className="h-auto w-full bg-transparent p-0">
          <Carousel
            opts={{ align: "start", dragFree: true }}
            className="w-full min-w-0 px-10"
          >
            <CarouselContent className="-ml-2 overflow-x-auto scroll-smooth snap-x snap-mandatory px-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_20px_rgba(0,0,0,0.06)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:px-6">
              {weeks.map((week) => (
                <CarouselItem
                  key={week.id}
                  className="basis-auto snap-start pl-2"
                >
                  <div className="group relative">
                    <TabsTrigger value={week.id} className="pr-8">
                      {week.label}
                      {weeks.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${week.label}`}
                          className="absolute top-1/2 right-1 size-5 -translate-y-1/2 rounded-sm opacity-60 hover:bg-muted-foreground/20 hover:opacity-100"
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={(event) => {
                            event.stopPropagation();
                            deleteWeek(week.id);
                          }}
                        >
                          <X className="size-3" />
                        </Button>
                      )}
                    </TabsTrigger>
                  </div>
                </CarouselItem>
              ))}

              <CarouselItem className="basis-auto snap-start pl-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addWeek}
                  aria-label="Add week"
                  className="shrink-0 text-primary"
                >
                  <Plus className="size-4" />
                  Add week
                </Button>
              </CarouselItem>
            </CarouselContent>

            <CarouselPrevious className="left-0 size-7" />
            <CarouselNext className="right-0 size-7" />
          </Carousel>
        </TabsList>
        {weeks.map((week) => (
          <TabsContent key={week.id} value={week.id}>
            <WorkoutPlanCarousel
              plans={week.plans}
              // onChange={(plans) =>
              //   setWeeks((prev) =>
              //     prev.map((w) => (w.id === week.id ? { ...w, plans } : w))
              //   )
              // }
              onDeletePlan={(planId: string) =>
                requestDeletePlan(week.id, planId)
              }
            ></WorkoutPlanCarousel>
          </TabsContent>
        ))}
        {/* <Button
            variant="outline"
            onClick={addWeek}
            aria-label="Add week"
            className="text-primary"
          >
            <Plus className="h-4 w-4 text-primary" />
            <span>Add Week</span>
          </Button> */}
      </Tabs>
      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete “{pendingDelete?.plan.name}”?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This plan also exists in {pendingDelete?.otherWeeks} other{" "}
              {pendingDelete?.otherWeeks === 1 ? "week" : "weeks"}. Delete it
              only from this week, or from all weeks?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                pendingDelete &&
                deletePlanInWeek(pendingDelete.weekId, pendingDelete.plan.id)
              }
            >
              Only this week
            </AlertDialogAction>
            <AlertDialogAction
              onClick={() =>
                pendingDelete && deletePlanEverywhere(pendingDelete.plan.id)
              }
            >
              All weeks
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
export default WeekTabs;

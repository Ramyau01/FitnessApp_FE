"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
type Exercise = { id: string; name: string; sets: string; reps: string };
type Plan = { id: string; name: string; exercises: Exercise[] };

/** One week: a carousel of selectable plan cards, with the chosen plan's exercises below. */
export function WeekPlans(props: {
  plans: Plan[];
  onChange: (plans: Plan[]) => void;
}) {
  const { plans, onChange } = props;
  const group = useId();
  const [api, setApi] = useState<CarouselApi>();
  const [selectedId, setSelectedId] = useState(plans[0]?.id ?? "");
  const prevCount = useRef(plans.length);

  // Fall back to the first plan if the selected one was deleted
  const selected = plans.find((p) => p.id === selectedId) ?? plans[0];
  // When a plan is added, scroll the track to it
  useEffect(() => {
    if (plans.length > prevCount.current) {
      api?.scrollTo(plans.length - 1);
    }
    prevCount.current = plans.length;
  }, [plans.length, api]);

  const addPlan = () => {
    const plan = newPlan(plans.length + 1);
    onChange([...plans, plan]);
    setSelectedId(plan.id);
  };

  const deletePlan = (id: string) => {
    const index = plans.findIndex((p) => p.id === id);
    const remaining = plans.filter((p) => p.id !== id);
    onChange(remaining);
    if (id === selected?.id) {
      setSelectedId(remaining[Math.max(0, index - 1)]?.id ?? "");
    }
  };
  const updatePlan = (id: string, fn: (plan: Plan) => Plan) =>
    onChange(plans.map((p) => (p.id === id ? fn(p) : p)));

  const updateExercise = (
    planId: string,
    exId: string,
    patch: Partial<Exercise>
  ) =>
    updatePlan(planId, (p) => ({
      ...p,
      exercises: p.exercises.map((e) =>
        e.id === exId ? { ...e, ...patch } : e
      ),
    }));
  return (
    <div className="flex flex-col gap-4">
      {/* Plans carousel */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Workout plans ({plans.length})</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Previous plans"
            onClick={() => api?.scrollPrev()}
          >
            <ChevronLeftIcon aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Next plans"
            onClick={() => api?.scrollNext()}
          >
            <ChevronRightIcon aria-hidden="true" />
          </Button>
          <Button size="sm" onClick={addPlan}>
            <Plus aria-hidden="true" /> Add plan
          </Button>
        </div>
      </div>

      {plans.length === 0 ? (
        <p className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
          No plans yet. Add one to get started.
        </p>
      ) : (
        <Carousel opts={{ align: "start" }} setApi={setApi}>
          <fieldset>
            <legend className="sr-only">Workout plan</legend>
            <CarouselContent>
              {plans.map((plan) => {
                const chosen = plan.id === selected?.id;
                return (
                  <CarouselItem
                    key={plan.id}
                    className="basis-3/4 sm:basis-1/2 lg:basis-1/3"
                  >
                    <div className="relative">
                      <label
                        className={cn(
                          "flex cursor-pointer flex-col gap-1 rounded-lg border bg-card p-4 pe-10",
                          "has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50",
                          chosen && "border-foreground bg-muted"
                        )}
                      >
                        <input
                          type="radio"
                          name={group}
                          value={plan.id}
                          checked={chosen}
                          onChange={() => setSelectedId(plan.id)}
                          className="peer sr-only"
                        />
                        <span className="truncate text-sm font-medium">
                          {plan.name || "Untitled plan"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {plan.exercises.length}{" "}
                          {plan.exercises.length === 1
                            ? "exercise"
                            : "exercises"}
                        </span>
                      </label>
                      {/* Outside the label so deleting doesn't also select */}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="absolute end-2 top-2"
                        aria-label={`Delete ${plan.name || "plan"}`}
                        onClick={() => deletePlan(plan.id)}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </fieldset>
        </Carousel>
      )}

      {/* Exercises for the selected plan */}
      {selected && (
        <div className="flex flex-col gap-3 rounded-lg border p-4">
          <div className="flex items-center gap-2">
            <Input
              aria-label="Plan name"
              value={selected.name}
              onChange={(e) =>
                updatePlan(selected.id, (p) => ({ ...p, name: e.target.value }))
              }
              className="max-w-xs font-medium"
            />
            <Button
              size="sm"
              variant="outline"
              className="ms-auto"
              onClick={() =>
                updatePlan(selected.id, (p) => ({
                  ...p,
                  exercises: [...p.exercises, newExercise()],
                }))
              }
            >
              <Plus aria-hidden="true" /> Add exercise
            </Button>
          </div>

          {/* Scrolls when the list gets long */}
          <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto pe-1">
            {selected.exercises.length === 0 && (
              <li className="py-6 text-center text-sm text-muted-foreground">
                No exercises in this plan yet.
              </li>
            )}
            {selected.exercises.map((ex) => (
              <li key={ex.id} className="flex items-center gap-2">
                <Input
                  aria-label="Exercise name"
                  placeholder="Exercise"
                  value={ex.name}
                  onChange={(e) =>
                    updateExercise(selected.id, ex.id, { name: e.target.value })
                  }
                  className="min-w-0 flex-1"
                />
                <Input
                  aria-label="Sets"
                  inputMode="numeric"
                  value={ex.sets}
                  onChange={(e) =>
                    updateExercise(selected.id, ex.id, { sets: e.target.value })
                  }
                  className="w-16 text-center"
                />
                <span className="text-xs text-muted-foreground">×</span>
                <Input
                  aria-label="Reps"
                  inputMode="numeric"
                  value={ex.reps}
                  onChange={(e) =>
                    updateExercise(selected.id, ex.id, { reps: e.target.value })
                  }
                  className="w-16 text-center"
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Delete exercise"
                  onClick={() =>
                    updatePlan(selected.id, (p) => ({
                      ...p,
                      exercises: p.exercises.filter((e) => e.id !== ex.id),
                    }))
                  }
                >
                  <X aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

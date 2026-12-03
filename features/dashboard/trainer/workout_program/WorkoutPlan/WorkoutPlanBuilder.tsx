"use client";

import { useMemo, useState } from "react";
import { Dumbbell, Plus, Search, Trash2 } from "lucide-react";
import Block from "./Block";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
// import ExerciseLibrary from "@/features/dashboard/trainer/workout_plans/components/ExerciseLibraryContent";
import { ExerciseLibrary } from "../ExerciseSearch/ExerciseLibraryUI";
import WorkoutPlanGroupingMockup from "./GroupedExercises";

type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  restSeconds: number;
};

const INITIAL_EXERCISES: Exercise[] = [
  {
    id: "barbell-back-squat",
    name: "Barbell Back Squat",
    muscleGroup: "Legs",
    sets: 4,
    reps: 8,
    restSeconds: 90,
  },
];

export function WorkoutBuilder() {
  const [planName, setplanName] = useState("");
  const [exercises, setExercises] = useState(INITIAL_EXERCISES);
  const [isSaved, setIsSaved] = useState(false);

  function updateExercise(
    id: string,
    field: "sets" | "reps" | "restSeconds",
    value: number
  ) {
    setIsSaved(false);
    setExercises((current) =>
      current.map((exercise) =>
        exercise.id === id
          ? { ...exercise, [field]: Math.max(0, value || 0) }
          : exercise
      )
    );
  }

  function removeExercise(id: string) {
    setIsSaved(false);
    setExercises((current) => current.filter((exercise) => exercise.id !== id));
  }

  function saveWorkout() {
    window.localStorage.setItem(
      "workout-builder-draft",
      JSON.stringify({ planName, exercises })
    );
    setIsSaved(true);
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Workout builder
          </h1>
          <p className="text-sm text-muted-foreground">
            Build a routine, then save it when it is ready for your client.
          </p>
        </div>

        <Button disabled={exercises.length === 0} onClick={saveWorkout}>
          {isSaved ? "Saved locally" : "Save workout"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] bg-slate-50">
        <Card>
          <CardHeader>
            <CardTitle>Workout Plan</CardTitle>
            <CardDescription>
              Set the plan name and configure each exercise.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 ">
            <label className="block space-y-2  font-medium">
              <h2>
                <span className="font-bold">Step 1: </span>Define a Plan name
              </h2>

              <Input
                value={planName}
                onChange={(event) => {
                  setplanName(event.target.value);
                  setIsSaved(false);
                }}
                placeholder="e.g Full body strength or Push"
              />
            </label>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-medium">
                  <span className="font-bold">Step 2: </span>Select Exercises
                </h2>
                <span className="text-sm text-muted-foreground">
                  {exercises.length} selected
                </span>
              </div>

              {exercises.length === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                  Add an exercise from the library to begin building this
                  workout.
                </div>
              ) : (
                <div>
                  {/* <ExerciseCarousel></ExerciseCarousel> */}
                  <Carousel opts={{ align: "start" }} className="w-full px-10">
                    <CarouselContent>
                      {exercises.map((exercise) => (
                        <CarouselItem
                          key={exercise.name}
                          className="basis-[85%] basis-1/3 lg:basis-1/3 xl:basis-1/4"
                        >
                          <Card className="h-full overflow-hidden border-border/60 py-0">
                            <CardHeader className="px-2 pt-2 pb-2">
                              <div className="flex justify-between">
                                <CardTitle className="font-semibold text-xs sm:text-sm">
                                  {exercise.name}
                                </CardTitle>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-sm"
                                  onClick={() => removeExercise(exercise.id)}
                                  aria-label={`Remove ${exercise.name}`}
                                >
                                  <Trash2 className="size-4 text-destructive" />
                                </Button>
                              </div>
                              <div className="flex justify-start align-bottom">
                                <Badge variant="secondary">
                                  {exercise.muscleGroup}
                                </Badge>
                              </div>
                            </CardHeader>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>

                    <CarouselPrevious className="left-0" />
                    <CarouselNext className="right-0" />
                  </Carousel>
                </div>
                // <div className="space-y-3">
                //   {exercises.map((exercise, index) => (
                //     <div key={exercise.id} className="rounded-lg border p-4">
                //       <div className="flex items-start justify-between gap-3">
                //         <div className="flex min-w-0 items-center gap-3">
                //           <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-sm font-medium">
                //             {index + 1}
                //           </span>
                //           <div className="min-w-0">
                //             <p className="truncate font-medium">
                //               {exercise.name}
                //             </p>
                //             <Badge variant="secondary" className="mt-1">
                //               {exercise.muscleGroup}
                //             </Badge>
                //           </div>
                //         </div>

                //         <Button
                //           type="button"
                //           variant="ghost"
                //           size="icon-sm"
                //           onClick={() => removeExercise(exercise.id)}
                //           aria-label={`Remove ${exercise.name}`}
                //         >
                //           <Trash2 className="size-4 text-destructive" />
                //         </Button>
                //       </div>

                //       <div className="mt-4 grid grid-cols-3 gap-3">
                //         <NumberField
                //           label="Sets"
                //           value={exercise.sets}
                //           onChange={(value) =>
                //             updateExercise(exercise.id, "sets", value)
                //           }
                //         />
                //         <NumberField
                //           label="Reps"
                //           value={exercise.reps}
                //           onChange={(value) =>
                //             updateExercise(exercise.id, "reps", value)
                //           }
                //         />
                //         <NumberField
                //           label="Rest (sec)"
                //           value={exercise.restSeconds}
                //           onChange={(value) =>
                //             updateExercise(exercise.id, "restSeconds", value)
                //           }
                //         />
                //       </div>
                //     </div>
                //   ))}
                // </div>
              )}
            </div>
            <div className="flex items-center justify-between">
              <h2 className="font-medium">
                <span className="font-bold">Step 3: </span>Program Design
              </h2>
            </div>
            {/* the below block should take the exercises from the carousel and first have default set type - Straight sets, later user should be able to use the implementation from below code */}
            {/* <Block></Block> */}
            <WorkoutPlanGroupingMockup></WorkoutPlanGroupingMockup>
          </CardContent>
        </Card>
        <ExerciseLibrary
          setIsSaved={setIsSaved}
          setExercises={setExercises}
        ></ExerciseLibrary>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="space-y-1 text-xs font-medium text-muted-foreground">
      {label}
      <Input
        type="number"
        min={0}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-9 px-2 text-sm text-foreground"
      />
    </label>
  );
}

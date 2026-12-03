"use client";

import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FunnelPlus } from "lucide-react";
import { FilterDrawer } from "@/components/ui/filter-drawer";
import { useExerciseFilters } from "@/context/ExerciseFilterContext";
import { exerciseAPI } from "@/lib/api/exercise";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { ExerciseSummaryItem } from "@/types/exercise";
import { useDebouncedCallback } from "use-debounce";
type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  restSeconds: number;
};

type LibraryExercise = Pick<Exercise, "name" | "muscleGroup">;

const EXERCISE_LIBRARY: LibraryExercise[] = [
  { name: "Barbell Back Squat", muscleGroup: "Legs" },
  { name: "Romanian Deadlift", muscleGroup: "Hamstrings" },
  { name: "Barbell Bench Press", muscleGroup: "Chest" },
  { name: "Lat Pulldown", muscleGroup: "Back" },
  { name: "Dumbbell Shoulder Press", muscleGroup: "Shoulders" },
  { name: "Cable Row", muscleGroup: "Back" },
];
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

const ExerciseLibraryContent = ({ onAddExercise }) => {
  const [inputValue, setInputValue] = useState(""); // what the user sees typing
  const [libraryQuery, setLibraryQuery] = useState(""); // what actually drives the query
  const [page, setPage] = useState(1);
  const { getToken } = useAuth();
  const { filters } = useExerciseFilters();

  // const matchingExercises = useMemo(() => {
  //   const query = libraryQuery.trim().toLowerCase();

  //   return EXERCISE_LIBRARY.filter((exercise) => {
  //     return (
  //       exercise.name.toLowerCase().includes(query) ||
  //       exercise.muscleGroup.toLowerCase().includes(query)
  //     );
  //   });
  // }, [libraryQuery]);
  const debouncedSetQuery = useDebouncedCallback((term: string) => {
    setLibraryQuery(term);
    setPage(1); // reset to page 1 on a new search, same as your URL-based Search does
  }, 500);
  function handleSearchChange(value: string) {
    setInputValue(value);
    debouncedSetQuery(value);
  }

  // function addExercise(exercise: ExerciseSummaryItem) {
  //   setExercises((current) => [
  //     ...current,
  //     {
  //       id: exercise.id,
  //       name: exercise.exercise_name,
  //       muscleGroup: exercise.body_part,

  //     },
  //   ]);
  // }

  const { data, isLoading } = useQuery({
    queryKey: ["exercises", libraryQuery, filters, page],
    queryFn: async () => {
      const token = await getToken();
      return exerciseAPI.getFilteredExercises(
        page,
        token,
        libraryQuery,
        filters
      );
    },
    // placeholderData: (previousData) => previousData,
  });
  // if (isLoading)
  //   return (
  //     <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700" />
  //   );

  const exercises = data?.exercises ?? [];

  return (
    <div className="w-full border border-slate-100  bg-white rounded-xl ">
      <Card className="h-fit border border-slate-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="size-5" />
            Exercise library
          </CardTitle>
          <CardDescription>
            Choose an exercise to add it to this workout.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex flex-row gap-2">
            <div className="relative flex-1 ">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground " />
              <Input
                value={inputValue}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Search exercises"
                className="pl-9 border-slate-200"
              />
            </div>
            <div>
              <FilterDrawer></FilterDrawer>
            </div>
          </div>

          <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
            {exercises.map((exercise) => (
              <Button
                key={exercise.id}
                type="button"
                variant="outline"
                className="h-auto w-full justify-between px-3 py-2 text-left border-slate-200"
                onClick={() => onAddExercise(exercise)}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {exercise.exercise_name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {exercise.body_part}
                  </span>
                </span>
                <Plus className="size-4 shrink-0" />
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default ExerciseLibraryContent;

// create a scrollable drawer with filters
//apply filters
//display selected exercises

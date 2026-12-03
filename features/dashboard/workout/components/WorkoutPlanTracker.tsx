"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import {
  CalendarDays,
  Dumbbell,
  Save,
  StickyNote,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

type ExerciseLog = {
  name: string;
  prescription: string;
  note: string;
  sets: Array<{ reps: number; weight: number }>;
};

const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];

const schedule = [
  {
    day: "Monday",
    focus: "Squat dominant + supportive pull",
    intensity: ["Heavy", "Moderate", "Light"],
    target: [
      "4–6 sets × 3–5 reps",
      "3–4 sets × 4–8 reps",
      "3 sets × 10–15 reps, tempo",
    ],
  },
  {
    day: "Tuesday",
    focus: "Deadlift + push",
    intensity: ["Light", "Heavy", "Moderate"],
    target: [
      "3–4 sets × 4–8 reps, tempo",
      "3 sets × 15–20 reps, tempo",
      "4–6 sets × 3–5 reps",
    ],
  },
  {
    day: "Wednesday",
    focus: "Leg day 2 + pull",
    intensity: ["Moderate", "Light", "Heavy"],
    target: [
      "3 sets × 15–20 reps",
      "4–6 sets × 3–5 reps",
      "3–4 sets × 4–8 reps",
    ],
  },
  {
    day: "Thursday",
    focus: "Rest",
    intensity: ["Rest", "Rest", "Rest"],
    target: ["Recovery", "Recovery", "Recovery"],
  },
  {
    day: "Friday",
    focus: "Push + core",
    intensity: ["Heavy", "Heavy", "Heavy"],
    target: [
      "4–6 sets × 3–5 reps",
      "4–6 sets × 3–5 reps",
      "4–6 sets × 3–5 reps",
    ],
  },
  {
    day: "Saturday / Sunday",
    focus: "Mobility + core + shoulders / triceps / biceps",
    intensity: ["Optional", "Optional", "Optional"],
    target: ["Accessory work", "Accessory work", "Accessory work"],
  },
] as const;

const initialExercises: ExerciseLog[] = [
  {
    name: "BB Back Squat",
    prescription:
      "Heavy: 4–6 sets × 3–5 reps. Moderate: 3–4 sets × 4–8 reps. Light: 3 sets × 10–15 reps with a slow eccentric.",
    note: "Keep 2 reps in reserve. Next heavy day: try 67.5 kg.",
    sets: [
      { reps: 12, weight: 55 },
      { reps: 12, weight: 55 },
      { reps: 12, weight: 55 },
      { reps: 0, weight: 45 },
    ],
  },
  {
    name: "Leg Press",
    prescription: "3–4 sets × 8–12 reps with a slow eccentric.",
    note: "Use 100 kg for 15 reps.",
    sets: [
      { reps: 15, weight: 110 },
      { reps: 15, weight: 110 },
      { reps: 15, weight: 110 },
      { reps: 0, weight: 100 },
    ],
  },
  {
    name: "Leg Extension",
    prescription: "3 sets × 10–15 reps. Last set to failure.",
    note: "Use more than 56 kg.",
    sets: [
      { reps: 14, weight: 61 },
      { reps: 14, weight: 61 },
      { reps: 15, weight: 61 },
      { reps: 0, weight: 0 },
    ],
  },
  {
    name: "DB Romanian Deadlift",
    prescription: "3 sets × 6–10 reps.",
    note: "As many reps as you can.",
    sets: [
      { reps: 14, weight: 35 },
      { reps: 12, weight: 35 },
      { reps: 11, weight: 35 },
      { reps: 0, weight: 0 },
    ],
  },
  {
    name: "Seated Hamstring Curl",
    prescription: "3 sets × 10–15 reps.",
    note: "Use heavier weight when form stays controlled.",
    sets: [
      { reps: 12, weight: 34 },
      { reps: 9, weight: 34 },
      { reps: 14, weight: 34 },
      { reps: 0, weight: 0 },
    ],
  },
  {
    name: "Seated Calf Raise",
    prescription: "3 sets × 10–15 reps. Pause 2–3 seconds at the top.",
    note: "Use 40 kg for high reps.",
    sets: [
      { reps: 11, weight: 40 },
      { reps: 14, weight: 40 },
      { reps: 12, weight: 40 },
      { reps: 0, weight: 0 },
    ],
  },
  {
    name: "Face Pull",
    prescription: "3 sets × 8–12 reps.",
    note: "",
    sets: [
      { reps: 12, weight: 41 },
      { reps: 12, weight: 41 },
      { reps: 15, weight: 41 },
      { reps: 0, weight: 0 },
    ],
  },
  {
    name: "Lat Pull Down",
    prescription: "3 sets × 8–12 reps.",
    note: "Use more than 50 kg when ready.",
    sets: [
      { reps: 12, weight: 50 },
      { reps: 12, weight: 50 },
      { reps: 12, weight: 50 },
      { reps: 0, weight: 0 },
    ],
  },
];

function volume(sets: ExerciseLog["sets"]) {
  return sets.reduce((total, set) => total + set.reps * set.weight, 0);
}

export function WorkoutPlanTracker() {
  const [totalWeeks, setTotalWeeks] = useState([
    "Week 1",
    "Week 2",
    "Week 3",
    "Week 4",
  ]);
  // week index
  const [week, setWeek] = useState<(typeof weeks)[number]>("Week 1");

  const [date, setDate] = useState("2026-08-25");
  const [notes, setNotes] = useState(
    "Focus on controlled tempo and leave two reps in reserve for the main lift."
  );
  const [exercises, setExercises] = useState(initialExercises);
  const [saved, setSaved] = useState(false);

  const weekIndex = weeks.indexOf(week);
  const totalVolume = useMemo(
    () =>
      exercises.reduce((total, exercise) => total + volume(exercise.sets), 0),
    [exercises]
  );

  function updateSet(
    exerciseIndex: number,
    setIndex: number,
    field: "reps" | "weight",
    value: number
  ) {
    setSaved(false);
    setExercises((current) =>
      current.map((exercise, currentExerciseIndex) =>
        currentExerciseIndex !== exerciseIndex
          ? exercise
          : {
              ...exercise,
              sets: exercise.sets.map((set, currentSetIndex) =>
                currentSetIndex !== setIndex
                  ? set
                  : { ...set, [field]: Math.max(0, value || 0) }
              ),
            }
      )
    );
  }

  function addWeek() {
    const nextWeek = `Week ${weeks.length + 1}`;
    weeks.push(nextWeek);
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Dumbbell className="size-4" /> Workout Program
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ramya’s 3-week strength plan
          </h1>
          {/* <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Periodized lower-body and pull training with an editable set log and
            volume tracking.
          </p> */}
        </div>
        <Button onClick={() => setSaved(true)}>
          <Save className="size-4" />
          {saved ? "Changes saved" : "Save changes"}
        </Button>
      </header>

      <Card className="gap-4 py-0 ">
        <CardHeader className="border-b py-5">
          <CardTitle className="text-base">Weekly schedule</CardTitle>
          <CardDescription>
            Select a week to see its intensity and target for every training
            day.
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-5">
          <Tabs
            value={week}
            onValueChange={(value) => {
              setWeek(value as (typeof weeks)[number]);
              setSaved(false);
            }}
          >
            <TabsList className="w-full sm:w-auto">
              {weeks.map((week) => (
                <TabsTrigger key={week} value={week}>
                  {week}
                </TabsTrigger>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={addWeek}
                className="shrink-0"
              >
                <Plus className="size-4" />
                Add week
              </Button>
            </TabsList>
            {weeks.map((week) => (
              <TabsContent
                key={week}
                value={week}
                className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {schedule.map((session) => (
                  <div key={session.day} className="rounded-lg border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">{session.day}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {session.focus}
                        </p>
                      </div>
                      <Badge
                        variant={
                          session.intensity[weekIndex] === "Rest"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {session.intensity[weekIndex]}
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm">{session.target[weekIndex]}</p>
                  </div>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <Card className="gap-0 py-0">
          <CardHeader className="border-b py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Leg day 1 + pull</CardTitle>
                <CardDescription>
                  Record each set. Volume updates from reps × weight.
                </CardDescription>
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <CalendarDays className="size-4 text-muted-foreground" />
                <Input
                  aria-label="Workout date"
                  type="date"
                  value={date}
                  onChange={(event) => {
                    setDate(event.target.value);
                    setSaved(false);
                  }}
                  className="w-40"
                />
              </label>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-1">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-52">Exercise</TableHead>
                  <TableHead>Set 1</TableHead>
                  <TableHead>Set 2</TableHead>
                  <TableHead>Set 3</TableHead>
                  <TableHead>Set 4</TableHead>
                  <TableHead className="text-right">Volume</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exercises.map((exercise, exerciseIndex) => (
                  <TableRow key={exercise.name}>
                    <TableCell className="whitespace-normal">
                      <p className="font-medium">{exercise.name}</p>
                      <p className="mt-1 max-w-64 text-xs text-muted-foreground">
                        {exercise.prescription}
                      </p>
                    </TableCell>
                    {exercise.sets.map((set, setIndex) => (
                      <TableCell key={setIndex}>
                        <div className="grid min-w-24 grid-cols-2 gap-1">
                          <Input
                            aria-label={`${exercise.name} set ${
                              setIndex + 1
                            } reps`}
                            type="number"
                            min="0"
                            value={set.reps}
                            onChange={(event) =>
                              updateSet(
                                exerciseIndex,
                                setIndex,
                                "reps",
                                Number(event.target.value)
                              )
                            }
                            className="h-8 px-2 text-xs"
                          />
                          <Input
                            aria-label={`${exercise.name} set ${
                              setIndex + 1
                            } weight in kg`}
                            type="number"
                            min="0"
                            value={set.weight}
                            onChange={(event) =>
                              updateSet(
                                exerciseIndex,
                                setIndex,
                                "weight",
                                Number(event.target.value)
                              )
                            }
                            className="h-8 px-2 text-xs"
                          />
                        </div>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          reps · kg
                        </p>
                      </TableCell>
                    ))}
                    <TableCell className="text-right font-medium tabular-nums">
                      {volume(exercise.sets).toLocaleString()} kg
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <aside className="space-y-6">
          <Card className="gap-3 py-0">
            <CardHeader className="py-5">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="size-4" /> Session volume
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-5">
              <p className="text-3xl font-semibold tabular-nums">
                {totalVolume.toLocaleString()}{" "}
                <span className="text-base font-normal text-muted-foreground">
                  kg
                </span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Across {exercises.length} exercises on{" "}
                {new Intl.DateTimeFormat("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }).format(new Date(`${date}T12:00:00`))}
                .
              </p>
            </CardContent>
          </Card>
          <Card className="gap-3 py-0">
            <CardHeader className="py-5">
              <CardTitle className="flex items-center gap-2 text-base">
                <StickyNote className="size-4" /> Session notes
              </CardTitle>
              <CardDescription>
                Keep coaching cues and progression reminders here.
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-5">
              <Textarea
                value={notes}
                onChange={(event) => {
                  setNotes(event.target.value);
                  setSaved(false);
                }}
                rows={5}
              />
            </CardContent>
          </Card>
          <Card className="gap-3 py-0">
            <CardHeader className="py-5">
              <CardTitle className="text-base">Exercise reminders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pb-5">
              {exercises
                .filter((exercise) => exercise.note)
                .slice(0, 3)
                .map((exercise) => (
                  <div key={exercise.name}>
                    <p className="text-sm font-medium">{exercise.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {exercise.note}
                    </p>
                  </div>
                ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}

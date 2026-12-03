"use client";

import { useState } from "react";
import { Check, Layers, Sparkles, Trash2 } from "lucide-react";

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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
// import { ExerciseLibrary } from "../ExerciseSearch/ExerciseLibraryUI";
import { ExerciseLibrary } from "../ExerciseSearch/search_ui";
import Block from "./Block";
import {
  SCHEME_LABELS,
  GROUP_TYPES,
  createBlock,
  createSingleBlock,
  defaultSchemeFor,
  effectiveGroupType,
  flattenPrescriptions,
  normalizeBlocks,
  validGroupTypes,
} from "@/types/workoutblocks";
import { ExerciseSummaryItem } from "@/types/exercise";
import BottomDrawer from "@/components/BottomDrawer";

export function WorkoutBuilder() {
  const [planName, setPlanName] = useState("");
  const [blocks, setBlocks] = useState([]);
  // null = normal view. Otherwise the explicit "group exercises" flow.
  const [grouping, setGrouping] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  const totalExercises = blocks.reduce((n, b) => n + b.prescriptions.length, 0);
  const canGroup = totalExercises >= 2;

  function updateBlocks(updater) {
    setIsSaved(false);
    setBlocks(updater);
  }

  // Called by ExerciseLibrary when a trainer picks an exercise to add.
  function addExercise(exercise: ExerciseSummaryItem) {
    console.log("exercise selected is: ", exercise);
    updateBlocks((current) => [
      ...current,
      createSingleBlock({
        // id: `${exercise.name.toLowerCase().replaceAll(" ", "-")}-${Date.now()}`,
        id: exercise.id,
        exercise_name: exercise.exercise_name,
        body_part: exercise.body_part,
        short_demo_url: exercise.short_demo_url,
      }),
    ]);
  }

  function removeExercise(prescriptionId) {
    updateBlocks((current) =>
      normalizeBlocks(
        current.map((b) => ({
          ...b,
          prescriptions: b.prescriptions.filter((p) => p.id !== prescriptionId),
        }))
      )
    );
  }

  function startGrouping() {
    setGrouping({ selected: [], type: null, schemeType: "keep" });
  }

  function cancelGrouping() {
    setGrouping(null);
  }

  function toggleInGrouping(prescriptionId) {
    setGrouping((g) => ({
      ...g,
      selected: g.selected.includes(prescriptionId)
        ? g.selected.filter((id) => id !== prescriptionId)
        : [...g.selected, prescriptionId],
    }));
  }

  function saveWorkout() {
    window.localStorage.setItem(
      "workout-builder-draft",
      JSON.stringify({ planName, blocks })
    );
    setIsSaved(true);
  }

  const rows = flattenPrescriptions(blocks);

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

        <Button
          disabled={totalExercises === 0 || !!grouping}
          onClick={saveWorkout}
        >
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

          <CardContent className="space-y-5">
            <label className="block space-y-2 font-medium">
              <h2>
                <span className="font-bold">Step 1: </span>Define a Plan name
              </h2>
              <Input
                value={planName}
                onChange={(event) => {
                  setPlanName(event.target.value);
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
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {totalExercises} selected
                  </span>
                  {!grouping ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!canGroup}
                      onClick={startGrouping}
                    >
                      <Layers className="size-4" />
                      Group exercises
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={cancelGrouping}
                    >
                      Done grouping
                    </Button>
                  )}
                </div>
              </div>

              {totalExercises === 0 ? (
                <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                  Add an exercise from the library to begin building this
                  workout.
                </div>
              ) : (
                <Carousel opts={{ align: "start" }} className="w-full px-10">
                  <CarouselContent>
                    {rows.map(({ p, block }) => {
                      const isGroupedBlock = block.blockType !== "single";
                      const isSelected =
                        grouping?.selected.includes(p.id) ?? false;

                      return (
                        <CarouselItem
                          key={p.id}
                          className="basis-[85%] basis-1/3 lg:basis-1/3 xl:basis-1/4"
                        >
                          <Card
                            className={`h-full overflow-hidden border-border/60 py-0 ${
                              isSelected ? "ring-2 ring-primary" : ""
                            }`}
                          >
                            <CardHeader className="px-2 pt-2 pb-2">
                              <div className="flex items-center justify-between gap-1">
                                {grouping && (
                                  <Checkbox
                                    checked={isSelected}
                                    onCheckedChange={() =>
                                      toggleInGrouping(p.id)
                                    }
                                    aria-label={`Select ${p.exerciseName}`}
                                  />
                                )}
                                <CardTitle className="flex-1 truncate font-semibold text-xs sm:text-sm">
                                  {p.exerciseName}
                                </CardTitle>
                                {!grouping && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={() => removeExercise(p.id)}
                                    aria-label={`Remove ${p.exerciseName}`}
                                  >
                                    <Trash2 className="size-4 text-destructive" />
                                  </Button>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1 pt-1">
                                <Badge variant="secondary">{p.bodyPart}</Badge>
                                {/* Set type — always visible */}
                                <Badge variant="outline">
                                  {SCHEME_LABELS[p.scheme.type]}
                                </Badge>
                                {/* Group type — only once the exercise is
                                    actually part of a group */}
                                {isGroupedBlock && (
                                  <Badge className="bg-primary/10 text-primary">
                                    {GROUP_TYPES[block.blockType].label}
                                  </Badge>
                                )}
                              </div>
                            </CardHeader>
                          </Card>
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselPrevious className="left-0" />
                  <CarouselNext className="right-0" />
                </Carousel>
              )}

              {grouping && (
                <GroupingBar
                  grouping={grouping}
                  onChange={setGrouping}
                  onCancel={cancelGrouping}
                  onCreate={() => {
                    setGrouping(null);
                  }}
                  blocks={blocks}
                  setBlocks={updateBlocks}
                />
              )}
            </div>

            <div className="flex items-center justify-between">
              <h2 className="font-medium">
                <span className="font-bold">Step 3: </span>Program Design
              </h2>
            </div>

            <Block blocks={blocks} setBlocks={updateBlocks} />
          </CardContent>
        </Card>
        <div className="hidden lg:block">
          <ExerciseLibrary onAddExercise={addExercise} />
        </div>
      </div>
      <div className="block pb-22 lg:hidden lg:pb-0">
        <BottomDrawer>
          <ExerciseLibrary onAddExercise={addExercise} />
        </BottomDrawer>
      </div>
    </div>
  );
}

// Compact inline version of the earlier GroupingPanel — type + set-type
// pickers, driven by the carousel's checkbox selection above it.
function GroupingBar({
  grouping,
  onChange,
  onCancel,
  onCreate,
  blocks,
  setBlocks,
}) {
  const count = grouping.selected.length;
  const valid = validGroupTypes(count);
  const effective = effectiveGroupType(count, grouping.type);

  function createGroup() {
    if (!effective) return;
    const ids = new Set(grouping.selected);
    const { schemeType } = grouping;

    setBlocks((current) => {
      const picked = current
        .flatMap((b) => b.prescriptions)
        .filter((p) => ids.has(p.id))
        .map((p) =>
          schemeType === "keep"
            ? p
            : { ...p, isOverridden: true, scheme: defaultSchemeFor(schemeType) }
        );

      const insertAt = current.findIndex((b) =>
        b.prescriptions.some((p) => ids.has(p.id))
      );

      const stripped = current.map((b) => ({
        ...b,
        prescriptions: b.prescriptions.filter((p) => !ids.has(p.id)),
      }));

      return normalizeBlocks([
        ...stripped.slice(0, insertAt),
        createBlock(effective, picked),
        ...stripped.slice(insertAt),
      ]);
    });

    onCreate();
  }

  return (
    <div className="rounded-lg border border-primary/30 bg-primary/[0.03] p-3 space-y-3">
      <p className="text-xs text-muted-foreground">
        {count < 2
          ? "Select at least 2 exercises above."
          : GROUP_TYPES[effective]?.hint}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(GROUP_TYPES).map(([key, t]) => {
          const enabled = valid.includes(key);
          const active = effective === key;
          return (
            <button
              key={key}
              type="button"
              disabled={!enabled}
              onClick={() => onChange({ ...grouping, type: key })}
              className={`h-8 rounded-md border px-3 text-xs font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : enabled
                  ? "border-border bg-background hover:bg-muted"
                  : "border-border/50 bg-muted text-muted-foreground/50 cursor-not-allowed"
              }`}
            >
              {t.label} <span className="opacity-70">({t.range})</span>
            </button>
          );
        })}

        <select
          value={grouping.schemeType}
          onChange={(e) =>
            onChange({ ...grouping, schemeType: e.target.value })
          }
          className="h-8 rounded-md border border-border bg-background px-2 text-xs"
        >
          <option value="keep">Keep each exercise's own set type</option>
          {Object.entries(SCHEME_LABELS).map(([value, text]) => (
            <option key={value} value={value}>
              All: {text}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!effective}
          onClick={createGroup}
        >
          <Check className="size-4" />
          {effective
            ? `Create ${GROUP_TYPES[effective].label.toLowerCase()}`
            : "Create group"}
        </Button>
      </div>
    </div>
  );
}

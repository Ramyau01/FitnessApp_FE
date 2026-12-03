"use client";

import { useState } from "react";
import { Link2, Plus, RotateCcw, Trash2, Unlink, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExerciseLibrary } from "../ExerciseSearch/ExerciseLibraryUI";
import type {
  BlockType,
  ExercisePrescription,
  LibraryPick,
  SetScheme,
  SetSchemeType,
  WorkoutBlock,
} from "@/types/workoutplan";

/* -------------------------------------------------------------------------- */
/* helpers                                                                    */
/* -------------------------------------------------------------------------- */

const SCHEME_LABELS: Record<SetSchemeType, string> = {
  straight: "Straight sets",
  cluster: "Cluster set",
  drop_set: "Drop set",
  pyramid: "Pyramid",
};

function defaultSchemeFor(type: SetSchemeType): SetScheme {
  switch (type) {
    case "straight":
      return { type, sets: 3, reps: 10, loadPct: 70, restSec: 90 };
    case "cluster":
      return {
        type,
        clusters: 4,
        repsPerCluster: 3,
        intraClusterRestSec: 15,
        interSetRestSec: 120,
        loadPct: 85,
      };
    case "drop_set":
      return { type, drops: 2, loadDropPct: 20 };
    case "pyramid":
      return {
        type,
        steps: [
          { loadPct: 60, reps: 12 },
          { loadPct: 75, reps: 8 },
          { loadPct: 85, reps: 5 },
        ],
      };
  }
}

function createBlock(
  blockType: BlockType,
  prescriptions: ExercisePrescription[]
): WorkoutBlock {
  return {
    id: crypto.randomUUID(),
    blockType,
    rounds: 3,
    restBetweenExercisesSec: blockType === "circuit" ? 15 : 0,
    restAfterBlockSec: 90,
    prescriptions,
  };
}

// After any structural change: drop empty blocks, and a "group" with a single
// exercise left in it is just a single block again.
function normalizeBlocks(blocks: WorkoutBlock[]): WorkoutBlock[] {
  return blocks
    .filter((block) => block.prescriptions.length > 0)
    .map((block) =>
      block.prescriptions.length === 1 && block.blockType !== "single"
        ? { ...block, blockType: "single" as const }
        : block
    );
}

// Fixed ids (not crypto.randomUUID) so server and client render the same HTML.
const INITIAL_BLOCKS: WorkoutBlock[] = [
  {
    id: "block-initial",
    blockType: "single",
    rounds: 3,
    restBetweenExercisesSec: 0,
    restAfterBlockSec: 90,
    prescriptions: [
      {
        id: "rx-initial",
        exerciseId: "barbell-back-squat",
        name: "Barbell Back Squat",
        bodyPart: "Legs",
        isOverridden: false,
        scheme: {
          type: "straight",
          sets: 4,
          reps: 8,
          loadPct: 70,
          restSec: 90,
        },
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* WorkoutBuilder                                                             */
/* -------------------------------------------------------------------------- */

export function WorkoutBuilder() {
  const [planName, setPlanName] = useState("");
  const [defaultSchemeType, setDefaultSchemeType] =
    useState<SetSchemeType>("straight");
  const [blocks, setBlocks] = useState<WorkoutBlock[]>(INITIAL_BLOCKS);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isSaved, setIsSaved] = useState(false);

  const totalExercises = blocks.reduce(
    (sum, block) => sum + block.prescriptions.length,
    0
  );
  const selectedCount = selectedIds.size;

  function updateBlocks(updater: (current: WorkoutBlock[]) => WorkoutBlock[]) {
    setIsSaved(false);
    setBlocks(updater);
  }

  function changeDefaultSchemeType(type: SetSchemeType) {
    setDefaultSchemeType(type);
    // Applies to every exercise the trainer hasn't customized.
    updateBlocks((current) =>
      current.map((block) => ({
        ...block,
        prescriptions: block.prescriptions.map((rx) =>
          rx.isOverridden ? rx : { ...rx, scheme: defaultSchemeFor(type) }
        ),
      }))
    );
  }

  function addExercise(pick: LibraryPick) {
    const prescription: ExercisePrescription = {
      id: crypto.randomUUID(),
      exerciseId: pick.exerciseId,
      name: pick.name,
      bodyPart: pick.bodyPart,
      isOverridden: false,
      scheme: defaultSchemeFor(defaultSchemeType),
    };
    updateBlocks((current) => [
      ...current,
      createBlock("single", [prescription]),
    ]);
  }

  function updateBlock(blockId: string, updates: Partial<WorkoutBlock>) {
    updateBlocks((current) =>
      current.map((block) =>
        block.id === blockId ? { ...block, ...updates } : block
      )
    );
  }

  function updatePrescription(
    blockId: string,
    prescriptionId: string,
    updates: Partial<ExercisePrescription>
  ) {
    updateBlocks((current) =>
      current.map((block) =>
        block.id !== blockId
          ? block
          : {
              ...block,
              prescriptions: block.prescriptions.map((rx) =>
                rx.id === prescriptionId ? { ...rx, ...updates } : rx
              ),
            }
      )
    );
  }

  function removePrescription(blockId: string, prescriptionId: string) {
    updateBlocks((current) =>
      normalizeBlocks(
        current.map((block) =>
          block.id !== blockId
            ? block
            : {
                ...block,
                prescriptions: block.prescriptions.filter(
                  (rx) => rx.id !== prescriptionId
                ),
              }
        )
      )
    );
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(prescriptionId);
      return next;
    });
  }

  function toggleSelected(prescriptionId: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(prescriptionId);
      else next.delete(prescriptionId);
      return next;
    });
  }

  function groupSelected(blockType: "superset" | "circuit") {
    const ids = selectedIds;

    updateBlocks((current) => {
      // Selected exercises in the order they appear in the plan.
      const picked = current
        .flatMap((block) => block.prescriptions)
        .filter((rx) => ids.has(rx.id));

      // The new group takes the spot of the earliest block it pulled from.
      const insertAt = current.findIndex((block) =>
        block.prescriptions.some((rx) => ids.has(rx.id))
      );

      const stripped = current.map((block) => ({
        ...block,
        prescriptions: block.prescriptions.filter((rx) => !ids.has(rx.id)),
      }));

      return normalizeBlocks([
        ...stripped.slice(0, insertAt),
        createBlock(blockType, picked),
        ...stripped.slice(insertAt),
      ]);
    });

    setSelectedIds(new Set());
  }

  function ungroupBlock(blockId: string) {
    updateBlocks((current) =>
      current.flatMap((block) =>
        block.id !== blockId
          ? [block]
          : block.prescriptions.map((rx) => createBlock("single", [rx]))
      )
    );
  }

  function saveWorkout() {
    window.localStorage.setItem(
      "workout-builder-draft",
      JSON.stringify({ planName, defaultSchemeType, blocks })
    );
    setIsSaved(true);
  }

  const groupHint =
    selectedCount === 1
      ? "Pick one more exercise for a superset, or two more for a circuit."
      : selectedCount === 2
      ? "Select a third exercise to make a circuit instead."
      : null;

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

        <Button disabled={totalExercises === 0} onClick={saveWorkout}>
          {isSaved ? "Saved locally" : "Save workout"}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Card>
          <CardHeader>
            <CardTitle>Workout Plan</CardTitle>
            <CardDescription>
              Set the plan name, pick a default set type, and tick exercises to
              group them into a superset or circuit.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2 text-sm font-medium">
                Plan name
                <Input
                  value={planName}
                  onChange={(event) => {
                    setPlanName(event.target.value);
                    setIsSaved(false);
                  }}
                  placeholder="e.g Full body strength or Push"
                />
              </label>

              <div className="space-y-2 text-sm font-medium">
                <span className="block">Default set type</span>
                <Select
                  value={defaultSchemeType}
                  onValueChange={(value) =>
                    changeDefaultSchemeType(value as SetSchemeType)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(SCHEME_LABELS).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-medium">Exercises</h2>
                <span className="text-sm text-muted-foreground">
                  {totalExercises} in plan
                </span>
              </div>

              {blocks.length === 0 ? (
                <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                  Add an exercise from the library to begin building this
                  workout.
                </div>
              ) : (
                <div className="space-y-3">
                  {blocks.map((block) => (
                    <BlockCard
                      key={block.id}
                      block={block}
                      selectedIds={selectedIds}
                      defaultSchemeType={defaultSchemeType}
                      onToggleSelect={toggleSelected}
                      onUpdateBlock={(updates) =>
                        updateBlock(block.id, updates)
                      }
                      onUpdatePrescription={(rxId, updates) =>
                        updatePrescription(block.id, rxId, updates)
                      }
                      onRemovePrescription={(rxId) =>
                        removePrescription(block.id, rxId)
                      }
                      onUngroup={() => ungroupBlock(block.id)}
                    />
                  ))}
                </div>
              )}

              {selectedCount > 0 && (
                <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-background p-3 shadow-md">
                  <div>
                    <p className="text-sm font-medium">
                      {selectedCount} selected
                    </p>
                    {groupHint && (
                      <p className="text-xs text-muted-foreground">
                        {groupHint}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={selectedCount !== 2}
                      onClick={() => groupSelected("superset")}
                    >
                      Make superset
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={selectedCount < 3}
                      onClick={() => groupSelected("circuit")}
                    >
                      Make circuit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedIds(new Set())}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <ExerciseLibrary onAddExercise={addExercise} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BlockCard                                                                  */
/* -------------------------------------------------------------------------- */

type BlockCardProps = {
  block: WorkoutBlock;
  selectedIds: Set<string>;
  defaultSchemeType: SetSchemeType;
  onToggleSelect: (prescriptionId: string, checked: boolean) => void;
  onUpdateBlock: (updates: Partial<WorkoutBlock>) => void;
  onUpdatePrescription: (
    prescriptionId: string,
    updates: Partial<ExercisePrescription>
  ) => void;
  onRemovePrescription: (prescriptionId: string) => void;
  onUngroup: () => void;
};

function BlockCard({
  block,
  selectedIds,
  defaultSchemeType,
  onToggleSelect,
  onUpdateBlock,
  onUpdatePrescription,
  onRemovePrescription,
  onUngroup,
}: BlockCardProps) {
  const isGrouped = block.blockType !== "single";
  const isCircuit = block.blockType === "circuit";

  return (
    <div
      className={`rounded-lg border ${
        isGrouped ? "border-primary/40 bg-primary/[0.03]" : ""
      }`}
    >
      {isGrouped && (
        <div className="space-y-3 border-b border-primary/20 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link2 className="size-4 text-primary" />
              <span className="text-sm font-medium">
                {isCircuit ? "Circuit" : "Superset"}
              </span>
              {!isCircuit && (
                <span className="text-xs text-muted-foreground">
                  No rest between exercises
                </span>
              )}
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={onUngroup}>
              <Unlink className="size-4" />
              Ungroup
            </Button>
          </div>

          <div className="grid max-w-md grid-cols-3 gap-3">
            {isCircuit && (
              <>
                <NumberField
                  label="Rounds"
                  value={block.rounds}
                  onChange={(value) => onUpdateBlock({ rounds: value })}
                />
                <NumberField
                  label="Rest between (sec)"
                  value={block.restBetweenExercisesSec}
                  onChange={(value) =>
                    onUpdateBlock({ restBetweenExercisesSec: value })
                  }
                />
              </>
            )}
            <NumberField
              label="Rest after (sec)"
              value={block.restAfterBlockSec}
              onChange={(value) => onUpdateBlock({ restAfterBlockSec: value })}
            />
          </div>
        </div>
      )}

      <div className="divide-y px-4">
        {block.prescriptions.map((prescription, index) => (
          <ExerciseSlot
            key={prescription.id}
            prescription={prescription}
            label={isGrouped ? String.fromCharCode(65 + index) : undefined}
            selected={selectedIds.has(prescription.id)}
            onToggleSelect={(checked) =>
              onToggleSelect(prescription.id, checked)
            }
            onUpdate={(updates) =>
              onUpdatePrescription(prescription.id, updates)
            }
            onReset={() =>
              onUpdatePrescription(prescription.id, {
                isOverridden: false,
                scheme: defaultSchemeFor(defaultSchemeType),
              })
            }
            onRemove={() => onRemovePrescription(prescription.id)}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ExerciseSlot                                                               */
/* -------------------------------------------------------------------------- */

type ExerciseSlotProps = {
  prescription: ExercisePrescription;
  label?: string;
  selected: boolean;
  onToggleSelect: (checked: boolean) => void;
  onUpdate: (updates: Partial<ExercisePrescription>) => void;
  onReset: () => void;
  onRemove: () => void;
};

function ExerciseSlot({
  prescription,
  label,
  selected,
  onToggleSelect,
  onUpdate,
  onReset,
  onRemove,
}: ExerciseSlotProps) {
  return (
    <div className="py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Checkbox
            checked={selected}
            onCheckedChange={(checked) => onToggleSelect(checked === true)}
            aria-label={`Select ${prescription.name}`}
          />
          {label && (
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-xs font-medium">
              {label}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate font-medium">{prescription.name}</p>
            <Badge variant="secondary" className="mt-1">
              {prescription.bodyPart}
            </Badge>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {prescription.isOverridden && (
            <>
              <Badge variant="outline">Custom</Badge>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={onReset}
                aria-label={`Reset ${prescription.name} to plan default`}
              >
                <RotateCcw className="size-4" />
              </Button>
            </>
          )}
          <Select
            value={prescription.scheme.type}
            onValueChange={(value) =>
              onUpdate({
                isOverridden: true,
                scheme: defaultSchemeFor(value as SetSchemeType),
              })
            }
          >
            <SelectTrigger className="h-8 w-36 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SCHEME_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onRemove}
            aria-label={`Remove ${prescription.name}`}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </div>

      <div className="mt-4">
        <SchemeFields
          scheme={prescription.scheme}
          onChange={(scheme) => onUpdate({ isOverridden: true, scheme })}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SchemeFields                                                               */
/* -------------------------------------------------------------------------- */

function SchemeFields({
  scheme,
  onChange,
}: {
  scheme: SetScheme;
  onChange: (scheme: SetScheme) => void;
}) {
  switch (scheme.type) {
    case "straight":
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <NumberField
            label="Sets"
            value={scheme.sets}
            onChange={(value) => onChange({ ...scheme, sets: value })}
          />
          <NumberField
            label="Reps"
            value={scheme.reps}
            onChange={(value) => onChange({ ...scheme, reps: value })}
          />
          <NumberField
            label="Load (%)"
            value={scheme.loadPct}
            onChange={(value) => onChange({ ...scheme, loadPct: value })}
          />
          <NumberField
            label="Rest (sec)"
            value={scheme.restSec}
            onChange={(value) => onChange({ ...scheme, restSec: value })}
          />
        </div>
      );

    case "cluster":
      return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <NumberField
            label="Clusters"
            value={scheme.clusters}
            onChange={(value) => onChange({ ...scheme, clusters: value })}
          />
          <NumberField
            label="Reps / cluster"
            value={scheme.repsPerCluster}
            onChange={(value) => onChange({ ...scheme, repsPerCluster: value })}
          />
          <NumberField
            label="Intra rest (sec)"
            value={scheme.intraClusterRestSec}
            onChange={(value) =>
              onChange({ ...scheme, intraClusterRestSec: value })
            }
          />
          <NumberField
            label="Inter rest (sec)"
            value={scheme.interSetRestSec}
            onChange={(value) =>
              onChange({ ...scheme, interSetRestSec: value })
            }
          />
          <NumberField
            label="Load (%)"
            value={scheme.loadPct}
            onChange={(value) => onChange({ ...scheme, loadPct: value })}
          />
        </div>
      );

    case "drop_set":
      return (
        <div className="grid max-w-xs grid-cols-2 gap-3">
          <NumberField
            label="Drops"
            value={scheme.drops}
            onChange={(value) => onChange({ ...scheme, drops: value })}
          />
          <NumberField
            label="Load drop (%)"
            value={scheme.loadDropPct}
            onChange={(value) => onChange({ ...scheme, loadDropPct: value })}
          />
        </div>
      );

    case "pyramid":
      return <PyramidFields scheme={scheme} onChange={onChange} />;
  }
}

function PyramidFields({
  scheme,
  onChange,
}: {
  scheme: Extract<SetScheme, { type: "pyramid" }>;
  onChange: (scheme: SetScheme) => void;
}) {
  function updateStep(
    index: number,
    updates: Partial<{ loadPct: number; reps: number }>
  ) {
    onChange({
      ...scheme,
      steps: scheme.steps.map((step, i) =>
        i === index ? { ...step, ...updates } : step
      ),
    });
  }

  return (
    <div className="space-y-3">
      {scheme.steps.map((step, index) => (
        <div key={index} className="flex items-end gap-3">
          <span className="w-4 pb-2 text-xs text-muted-foreground">
            {index + 1}
          </span>
          <div className="w-28">
            <NumberField
              label="Load (%)"
              value={step.loadPct}
              onChange={(value) => updateStep(index, { loadPct: value })}
            />
          </div>
          <div className="w-24">
            <NumberField
              label="Reps"
              value={step.reps}
              onChange={(value) => updateStep(index, { reps: value })}
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="mb-0.5"
            onClick={() =>
              onChange({
                ...scheme,
                steps: scheme.steps.filter((_, i) => i !== index),
              })
            }
            aria-label={`Remove step ${index + 1}`}
          >
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          onChange({
            ...scheme,
            steps: [...scheme.steps, { loadPct: 70, reps: 8 }],
          })
        }
      >
        <Plus className="size-4" />
        Add step
      </Button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* NumberField                                                                */
/* -------------------------------------------------------------------------- */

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
        onChange={(event) =>
          onChange(Math.max(0, Number(event.target.value) || 0))
        }
        className="h-9 px-2 text-sm text-foreground"
      />
    </label>
  );
}

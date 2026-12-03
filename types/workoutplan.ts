export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  restSeconds: number;
};

export type SetScheme =
  | {
      type: "straight";
      sets: number;
      reps: number;
      loadPct: number;
      restSec: number;
    }
  | {
      type: "cluster";
      clusters: number;
      repsPerCluster: number;
      intraClusterRestSec: number;
      interSetRestSec: number;
      loadPct: number;
    }
  | { type: "drop_set"; drops: number; loadDropPct: number }
  | { type: "pyramid"; steps: { loadPct: number; reps: number }[] };

export type SetSchemeType = SetScheme["type"];

export const SCHEME_LABELS: Record<SetSchemeType, string> = {
  straight: "Straight sets",
  cluster: "Cluster set",
  drop_set: "Drop set",
  pyramid: "Pyramid",
};

export type BlockType = "single" | "superset" | "circuit";

export type ExercisePrescription = {
  id: string; // unique per slot in the plan (the same exercise can appear twice)
  exerciseId: string; // id from the exercise library
  name: string;
  bodyPart: string;
  scheme: SetScheme;
  isOverridden: boolean; // true once the trainer diverges from the plan default
};

export type WorkoutBlock = {
  id: string;
  blockType: BlockType;
  rounds: number; // circuit only
  restBetweenExercisesSec: number; // circuit only (superset is always 0)
  restAfterBlockSec: number; // superset + circuit
  prescriptions: ExercisePrescription[]; // array order = order in the block
};

// What the exercise library hands back when a trainer picks an exercise.
// Keeps the library decoupled from the plan's shape.
export type LibraryPick = {
  exerciseId: string;
  name: string;
  bodyPart: string;
};

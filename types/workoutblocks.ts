import type { ExerciseSummaryItem } from "./exercise";
import { SectionKey } from "./workoutProgram";
// Exercise Set
export const SCHEME_LABELS = {
  straight: "Straight sets",
  cluster: "Cluster set",
  drop_set: "Drop set",
  pyramid: "Pyramid",
  progressive_pyramid: "Progessive Warm-Up",
} as const;

export type SchemeType = keyof typeof SCHEME_LABELS;

export interface StraightScheme {
  type: "straight";
  sets: number;
  reps: number;
  loadPct?: number;
  restSec: number;
  rpe?: number;
}
export interface ClusterScheme {
  type: "cluster";
  clusters: number;
  repsPerCluster: number;
  intraClusterRestSec: number;
  interSetRestSec: number;
  loadPct?: number;
  rpe?: number;
}
export interface DropSetScheme {
  type: "drop_set";
  drops: number;
  loadDropPct: number;
  rpe?: number;
}
export interface PyramidStep {
  loadPct: number;
  reps: number;
  rpe?: number;
}
export interface PyramidScheme {
  type: "pyramid";
  steps: PyramidStep[];
}

//warmup
export interface ProgressiveWarmupStep {
  loadPct: number; // % of working weight
  reps: number; // target reps
  repsMax?: number; // upper end when the table gives a range (reps = lower end)
  note?: string;
  restSec?: number;
  isEmptyBar?: boolean; // load is the bar, not a percentage
}
export interface ProgressiveWarmupScheme {
  type: "progressive_pyramid";
  steps: ProgressiveWarmupStep[];
}

export interface EffortLevel {
  rir: number; // 5 represents "5+"
  rirOpenEnded?: boolean; // true for "5+"
  rpe: readonly number[]; // all RPE values that map to this RIR
  rpeOrBelow?: boolean; // true for "5 or below"
  label: string; // e.g. "Maximal Effort"
  interpretation: string;
}
// ---------- Data ----------

export type ExerciseScheme =
  | StraightScheme
  | ClusterScheme
  | DropSetScheme
  | PyramidScheme
  | ProgressiveWarmupScheme;

// Exercise Group Types
// A group is just exercises done back-to-back. The type only decides how many
// exercises it takes and what the rest rules look like.
export type GroupingType = {
  selected: string[];
  type: string | null;
  schemeType: string;
} | null;
export const GROUP_TYPES = {
  superset: {
    label: "Superset",
    range: "2",
    min: 2,
    max: 2,
    hint: "Two exercises back-to-back, no rest between.",
  },
  compound_set: {
    label: "Compound set",
    range: "2",
    min: 2,
    max: 2,
    hint: "Two exercises for the same muscle group, back-to-back.",
  },
  circuit: {
    label: "Circuit",
    range: "3+",
    min: 3,
    max: Infinity,
    hint: "Three or more exercises, repeated for several rounds.",
  },
} as const;

export type GroupType = keyof typeof GROUP_TYPES;

export type BlockType = "single" | "superset" | "compound_set" | "circuit";

export interface Prescription {
  id: string;
  exerciseName: string;
  bodyPart: string;
  videoUrl: string;
  isOverridden: boolean;
  scheme: ExerciseScheme;
}
export interface ExerciseBlock {
  id: string;
  blockType: BlockType;
  rounds: number;
  restBetweenExercisesSec: number;
  restAfterBlockSec: number;
  prescriptions: Prescription[];
}

// -----------------------------------------
// Default Scheme
// -----------------------------------------
type SchemeSelection = (type: SchemeType) => ExerciseScheme;
// use this scheme for warm up
export const warmupScheme: SchemeSelection = (type: SchemeType) => {
  switch (type) {
    case "straight":
      return { type, sets: 1, reps: 10, rpe: 5, loadPct: 50, restSec: 60 };
    case "pyramid":
      return {
        type,
        steps: [
          { loadPct: 22.5, reps: 12 }, // empty bar: 45 lb of a 200 lb target
          { loadPct: 50, reps: 8 },
          { loadPct: 70, reps: 4 },
          { loadPct: 85, reps: 2 },
          { loadPct: 92.5, reps: 1 }, // optional, for very heavy working loads
        ],
      };
    case "progressive_pyramid":
      return {
        type,
        steps: [
          {
            loadPct: 0,
            isEmptyBar: true,
            reps: 10,
            repsMax: 12,
            restSec: 30, // table says 30-60; store the low end or add restSecMax
            note: "Increase blood flow and lubricate joints",
          },
          {
            loadPct: 50,
            reps: 6,
            repsMax: 8,
            restSec: 60,
            note: "Dial in movement path and form",
          },
          {
            loadPct: 70,
            reps: 3,
            repsMax: 4,
            restSec: 90,
            note: "Acclimate to heavier tension",
          },
          {
            loadPct: 85,
            reps: 1,
            repsMax: 2,
            restSec: 120,
            note: "Prime the central nervous system (potentiation)",
          },
          {
            loadPct: 92.5,
            reps: 1,
            restSec: 150, // table says 2-3 min
            note: "Final heavy feel for very heavy working loads",
          },
        ],
      };
    default:
      return {
        type: "straight",
        sets: 1,
        reps: 10,
        rpe: 5,
        loadPct: 50,
        restSec: 60,
      };
  }
};
// use this scheme for conditioning / circuit workout
// export function defaultSchemeFor(type: SchemeType): ExerciseScheme
export const conditioningScheme: SchemeSelection = (type: SchemeType) => {
  switch (type) {
    case "straight":
      return {
        type,
        sets: 3, // Typically 3 circuit rounds
        reps: 15,
        loadPct: 55,
        rpe: 7.5, // Challenging pace, leaving ~2–3 reps in reserve so you don't burn out in Round 1
        restSec: 30,
      };
    case "cluster":
      return {
        type,
        clusters: 3,
        repsPerCluster: 5,
        intraClusterRestSec: 10,
        interSetRestSec: 45,
        loadPct: 65,
        rpe: 8, // Brisk, repeatable effort; 10s rest prevents hitting failure early
      };
    case "drop_set":
      return {
        type,
        drops: 2,
        loadDropPct: 25,
        rpe: 9.5, // High-fatigue metabolic finisher; push near failure on each drop
      };
    case "pyramid":
      return {
        type,
        steps: [
          { loadPct: 45, reps: 20, rpe: 7 }, // High-rep aerobic/endurance opener
          { loadPct: 55, reps: 15, rpe: 7.5 }, // Moderate load, steady output
          { loadPct: 65, reps: 12, rpe: 8.5 }, // Heavier final step with higher cardiovascular demand
        ],
      };
    default:
      return {
        type: "straight",
        sets: 3,
        reps: 15,
        loadPct: 55,
        rpe: 7.5,
        restSec: 30,
      };
  }
};
// export const strengthScheme: SchemeDefaults = (type) => {
//   /* ... */
// };
// export const stretchScheme: SchemeDefaults = (type) => {
//   /* ... */
// };
//Register them in one map
const SCHEME_DEFAULTS: Record<SectionKey, SchemeSelection> = {
  warmup: warmupScheme,
  strength: conditioningScheme,
  conditioning: conditioningScheme,
  stretch: conditioningScheme,
};
export function defaultSchemeForSection(
  section: SectionKey,
  type: SchemeType
): ExerciseScheme {
  return SCHEME_DEFAULTS[section](type);
}

export const uid = () => Math.random().toString(36).slice(2, 10);

export function validGroupTypes(count) {
  return Object.entries(GROUP_TYPES)
    .filter(([, t]) => count >= t.min && count <= t.max)
    .map(([key]) => key);
}

// The type that will actually be used: the one the trainer clicked if it fits
// the number of selected exercises, otherwise the first one that does.
export function effectiveGroupType(count, chosen) {
  const valid = validGroupTypes(count);
  return valid.includes(chosen) ? chosen : valid[0] ?? null;
}

export function createBlock(
  blockType: BlockType,
  prescriptions: Prescription[]
) {
  return {
    id: uid(),
    blockType,
    rounds: 3,
    restBetweenExercisesSec: blockType === "circuit" ? 15 : 0,
    restAfterBlockSec: 90,
    prescriptions,
  };
}

// One exercise, freshly added from the library — always a single block.
export function createSingleBlock(
  { id, exercise_name, body_part, short_demo_url }: ExerciseSummaryItem,
  section_type: SectionKey
): ExerciseBlock {
  return createBlock("single", [
    {
      id,
      exerciseName: exercise_name,
      bodyPart: body_part,
      videoUrl: short_demo_url,
      isOverridden: false,
      scheme: defaultSchemeForSection(section_type, "straight"),
    },
  ]);
}

// Drop empty blocks; a "group" left with one exercise is a single block again.
export function normalizeBlocks(blocks: ExerciseBlock[]): ExerciseBlock[] {
  return (
    blocks
      //delete empty block
      .filter((b) => b.prescriptions.length > 0)
      //if an exercise is deleted from the group and there is only one left - make the block type - Single
      .map((b) =>
        b.prescriptions.length === 1 && b.blockType !== "single"
          ? { ...b, blockType: "single" }
          : b
      )
  );
}

// Flat list of every prescription across every block, with the parent block
// attached — this is what the carousel renders in grouping mode.
export function flattenPrescriptions(blocks: ExerciseBlock[]) {
  return blocks.flatMap((block) =>
    block.prescriptions.map((p) => ({ p, block }))
  );
}

// ---------- Helpers for RIR and RPE----------

export const getLevelByRir = (rir: number) =>
  EFFORT_LEVELS.find((l) => l.rir === Math.min(Math.max(rir, 0), 5));

export const getLevelByRpe = (rpe: number) =>
  EFFORT_LEVELS.find((l) =>
    l.rpeOrBelow ? rpe <= l.rpe[0] : l.rpe.includes(rpe)
  );
export const formatRir = (l: EffortLevel) =>
  l.rirOpenEnded ? `${l.rir}+` : String(l.rir);

export const formatRpe = (l: EffortLevel) =>
  l.rpeOrBelow ? `${l.rpe[0]} or below` : l.rpe.join(" / ");

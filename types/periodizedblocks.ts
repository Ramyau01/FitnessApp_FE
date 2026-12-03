export interface EffortLevel {
  rir: number; // 5 represents "5+"
  rirOpenEnded?: boolean; // true for "5+"
  rpe: readonly number[]; // all RPE values that map to this RIR
  rpeOrBelow?: boolean; // true for "5 or below"
  label: string; // e.g. "Maximal Effort"
  interpretation: string;
}
// ---------- Data ----------

export const EFFORT_LEVELS: readonly EffortLevel[] = [
  {
    rir: 0,
    rpe: [10],
    label: "Maximal Effort",
    interpretation: "Train to absolute failure; cannot perform another rep.",
    // goals: ["strength_testing", "peak_intensity"],
  },
  {
    rir: 1,
    rpe: [9.5, 9],
    label: "Extremely Heavy",
    interpretation: "Can definitely do 1 more rep, maybe a grind for a 2nd.",
    // goals: ["strength", "power"],
  },
  {
    rir: 2,
    rpe: [8.5, 8],
    label: "Heavy / Vigorous",
    interpretation: "Can definitively do 2 more reps.",
    // goals: ["hypertrophy", "base_strength"],
  },
  {
    rir: 3,
    rpe: [7.5, 7],
    label: "Moderate / Hard",
    interpretation: "Can definitively do 3 more reps.",
    // goals: ["hypertrophy", "volume_accumulation"],
  },
  {
    rir: 4,
    rpe: [6],
    label: "Light / Moderate",
    interpretation: "Can do 4 more reps; weight moves fast.",
    // goals: ["warm_up", "dynamic_effort"],
  },
  {
    rir: 5,
    rirOpenEnded: true,
    rpe: [5],
    rpeOrBelow: true,
    label: "Minimal Strain",
    interpretation: "Little to no muscular fatigue.",
    // goals: ["active_recovery", "deload"],
  },
] as const;
// ---------- Scheme ----------

export interface EffortScheme {
  type: "effort";
  sets: number;
  reps: number;
  targetRir: number; // 0-5 (5 = 5+)
  restSec: number;
}

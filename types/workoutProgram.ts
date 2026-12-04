export const MAX_WEEKS = 6;
export type WorkoutWeekCreate = {
  duplicatePreviousWeek: boolean;
  duplicatePlanId?: string | null;
};

export type Exercise = {
  id: string;
  name: string;
  detail: string;
  sets?: string;
  reps?: string;
  restSeconds?: number;
};
// export type Plan = {
//   id: string;
//   name: string;
//   description: string;
//   warmup: Exercise[];
//   mainWorkout: Exercise[];
//   stretch: Exercise[];
// };
export type SectionKey = "warmup" | "strength" | "conditioning" | "stretch";
export const SECTIONKEYLIST: SectionKey[] = [
  "warmup",
  "strength",
  "conditioning",
  "stretch",
];
export const SECTIONS: { key: SectionKey; title: string; cta: string }[] = [
  { key: "warmup", title: "Warmup", cta: "Add exercises" },
  {
    key: "strength",
    title: "Strength Workout",
    cta: "Add exercises",
  },
  {
    key: "conditioning",
    title: "Circuit & Conditioning Workout",
    cta: "Add exercises",
  },

  { key: "stretch", title: "Stretch", cta: "Add exercises" },
];

export type PlanStatus = "unpublished" | "published";
export type Plan = {
  id: string;
  name: string;
  status: PlanStatus;
  description: string;
} & Record<SectionKey, Exercise[]>;
export type Week = {
  id: string;
  label: string;
  plans: Plan[]; // [] until the trainer creates one
};
// Data

export const NewWeek = (n: number): Week => ({
  id: crypto.randomUUID(),
  label: `Week ${n}`,
  // plans: [emptyPlan()],
  plans: workoutPlans,
});
export interface PendingDelete {
  weekId: string;
  plan: Plan;
  otherWeeks: number;
}
export const workoutPlans: Plan[] = [
  // {
  //   id: crypto.randomUUID(),
  //   name: "Leg Day 1 + Pull",
  //   description: "Squat-focused lower body and upper-back strength session.",
  //   warmup: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Treadmill Walk",
  //       detail: "Easy pace to raise body temperature.",
  //       sets: "1",
  //       reps: "5 min",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Hip Mobility",
  //       detail: "Controlled hip openers and rotations.",
  //       sets: "2",
  //       reps: "8 per side",
  //     },
  //   ],
  //   mainWorkout: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Barbell Back Squat",
  //       detail: "Main lower-body strength movement.",
  //       sets: "4",
  //       reps: "3–5",
  //       restSeconds: 180,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Leg Press",
  //       detail: "Slow eccentric on each repetition.",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 120,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Dumbbell Romanian Deadlift",
  //       detail: "Keep a neutral spine and controlled tempo.",
  //       sets: "3",
  //       reps: "6–10",
  //       restSeconds: 120,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Lat Pull Down",
  //       detail: "Pull elbows toward the hips.",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 90,
  //     },
  //   ],
  //   stretch: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Hamstring Stretch",
  //       detail: "Relax into the stretch without bouncing.",
  //       sets: "2",
  //       reps: "30 sec per side",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Child's Pose",
  //       detail: "Slow nasal breathing.",
  //       sets: "1",
  //       reps: "60 sec",
  //     },
  //   ],
  // },
  // {
  //   id: crypto.randomUUID(),
  //   name: "Deadlift + Push",
  //   description:
  //     "Posterior-chain work paired with chest and shoulder pressing.",
  //   warmup: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "5 minutes, easy pace",
  //       detail: "Easy pace to raise body temperature.",
  //       sets: "1",
  //       reps: "5 min",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "2 sets × 15 reps",
  //       detail: "Easy pace to raise body temperature.",
  //       sets: "1",
  //       reps: "5 min",
  //     },
  //   ],
  //   mainWorkout: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Deadlift",
  //       detail: "4–6 sets × 3–5 reps",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 90,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Dumbbell Bench Press",
  //       detail: "3–4 sets × 8–12 reps",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 90,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Overhead Press",
  //       detail: "3 sets × 8–10 reps",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 90,
  //     },
  //   ],
  //   stretch: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Chest doorway stretch",
  //       detail: "Relax into the stretch without bouncing.",
  //       sets: "2",
  //       reps: "30 sec per side",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Figure-four stretch",
  //       detail: "Slow nasal breathing.",
  //       sets: "1",
  //       reps: "60 sec",
  //     },
  //   ],
  // },
  // {
  //   id: crypto.randomUUID(),
  //   name: "Push + Core",
  //   description: "Upper-body pressing session with focused core work.",
  //   warmup: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Shoulder circles",
  //       detail: "2 sets × 10 reps",
  //       sets: "1",
  //       reps: "5 min",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Push-up warmup",
  //       detail: "2 sets × 8 reps",
  //       sets: "1",
  //       reps: "5 min",
  //     },
  //   ],
  //   mainWorkout: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Incline Dumbbell Press",
  //       detail: "4 sets × 6–8 reps",
  //       sets: "3",
  //       reps: "8–12",
  //       restSeconds: 90,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Cable Lateral Raise",
  //       detail: "3 sets × 12–15 reps",
  //       sets: "3",
  //       reps: "12-15",
  //       restSeconds: 90,
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Cable Crunch",
  //       detail: "3 sets × 12–15 reps",
  //       sets: "3",
  //       reps: "12-15",
  //       restSeconds: 90,
  //     },
  //   ],
  //   stretch: [
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Triceps stretch",
  //       detail: "2 × 30 seconds per side",
  //       sets: "1",
  //       reps: "60 sec",
  //     },
  //     {
  //       id: crypto.randomUUID(),
  //       name: "Cobra stretch",
  //       detail: "Slow nasal breathing.",
  //       sets: "1",
  //       reps: "60 sec",
  //     },
  //   ],
  // },
];

export type WorkoutPlanResponse = {
  id: string;
  weekId: string;
  clientProfileId: string;
  name: string;
  description: string | null;
  sourcePlanId: string | null;
  status: PlanStatus;
  createdAt: string;
  updatedAt: string;
};

export type WorkoutWeekResponse = {
  id: string;
  clientUserId: string;
  clientProfileId: string;
  position: number;
  label: string;
  createdAt: string;
  plans: WorkoutPlanResponse[];
};

export type WorkoutProgramResponse = {
  weeks: WorkoutWeekResponse[];
};

export type WorkoutPlanCreateRequest = {
  name?: string | null;
  description?: string | null;
  week_id: string;
};
export type WorkoutPlanUpdateRequest = {
  name?: string | null;
  description?: string | null;
};

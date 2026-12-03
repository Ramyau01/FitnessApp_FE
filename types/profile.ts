// //union
// export type Step = "you" | "health" | "habits" | "fitness" | "goals";
// //an array called STEPS with exact string values - "goals" | "you" | "fitness" | "coaches"
// export const STEPS: Step[] = ["you", "health", "habits", "fitness", "goals"];
// export const STEP_LABELS: Record<Step, string> = {
//   you: "You",
//   health: "Health",
//   habits: "Habits",
//   fitness: "Fitness",
//   goals: "Goals",
// };

// // ─── Types derived from schema ────────────────────────────────────────────────

// export type GoalValue = OnboardingFormData["goals"][number];
// export type FitnessLevel = NonNullable<OnboardingFormData["fitnessLevel"]>;
// export type WorkoutPreference = NonNullable<
//   OnboardingFormData["workoutPreference"]
// >;
// // export type GoalValue =
// //   | "lose-weight"
// //   | "tone-muscle"
// //   | "build-strength"
// //   | "endurance"
// //   | "mobility"
// //   | "general";

// // export type FitnessLevel = "beginner" | "intermediate" | "advanced" | "athlete";

// // ─── Schema (single source of truth) ─────────────────────────────────────────

// export type YesNoDetail = {
//   value: boolean;
//   detail: string;
// };

// export interface OnboardingFormData {
//   // Basics

//   age: number | null;
//   height: number | null;
//   weight: number | null;
//   gender: string | null;

//   // Medical
//   medicalConditions: YesNoDetail | null; // yes/no + description
//   recentRecovery: YesNoDetail | null;
//   injuries: YesNoDetail | null;
//   surgeries: YesNoDetail | null;
//   familyHistory: YesNoDetail | null;
//   lastCheckup: YesNoDetail | null;

//   // Lifestyle
//   tobaccoAlcohol: string | null;
//   sleepHours: number | null;
//   sleepQuality: string | null;
//   stressLevel: number | null; // 1–10

//   // Readiness (PAR-Q — all yes/no)
//   hasHeartCondition: boolean | null;
//   hasChestPain: boolean | null;
//   hasDizziness: boolean | null;
//   hasChronicCondition: boolean | null;
//   hasBoneJointIssue: boolean | null;
//   needsMedicalSupervision: boolean | null;

//   // Preferences
//   lastExercise: string | null;
//   workoutPreference: "gym" | "home" | "both" | null;
//   goals: GoalValue[];

//   //Fitness
//   fitnessLevel: FitnessLevel | null;
// }

// export const INITIAL_DATA: OnboardingFormData = {
//   // Basics
//   // firstName: "",
//   // lastName: "",
//   // email: "",
//   age: null,
//   height: null,
//   weight: null,
//   gender: null,

//   // Medical
//   medicalConditions: null,
//   recentRecovery: null,
//   injuries: null,
//   surgeries: null,
//   familyHistory: null,
//   lastCheckup: null,

//   // Lifestyle
//   tobaccoAlcohol: null,
//   sleepHours: null,
//   sleepQuality: null,
//   stressLevel: null,

//   // Readiness (PAR-Q)
//   hasHeartCondition: null,
//   hasChestPain: null,
//   hasDizziness: null,
//   hasChronicCondition: null,
//   hasBoneJointIssue: null,
//   needsMedicalSupervision: null,

//   // Preferences
//   lastExercise: null,
//   workoutPreference: null,
//   goals: [],

//   fitnessLevel: null,
// };

export type ExerciseSummaryItem = {
  id: string;
  exercise_name: string;
  short_demo_url: string;
  body_part: string;
};
type Citation = {
  url: string;
  note: string;
};
export type ExercisesAIResponse = {
  condition: string;
  preferred: ExerciseSummaryItem[];
  conditional: ExerciseSummaryItem[];
  insufficient_evidence: string[];
  citations: Citation[];
};
export type ConditionItem = {
  condition_name: string;
  condition_description: string;
};
export type ConditionResult = {
  condition: ConditionItem[];
};

export type PaginatedExerciseSummaryResponse = {
  exercises: ExerciseSummaryItem[];
  total_pages: number;
  total_exercises: number;
  limit: number;
  skip: number;
};

export type SkillLevel = "beginner" | "novice" | "intermediate" | "advanced";

export type Plane =
  | "sagittal plane"
  | "transverse plane"
  | "frontal plane"
  | "multiplanar";

export type Mechanics = "isolation" | "compound";

export type Laterality =
  | "contralateral"
  | "bilateral"
  | "unilateral"
  | "ipsilateral";

export type BodyRegion = "upper body" | "core" | "full body" | "lower body";
type FilterOption<T extends string> = {
  label: string;
  value: T;
};
//modify empty filters when ExerciseFilters is modified
export type ExerciseFilters = {
  skill_level: SkillLevel[];
  plane: Plane[];
  mechanics: Mechanics[];
  laterality: Laterality[];
  body_region: BodyRegion[];
};
export const EMPTY_FILTERS: ExerciseFilters = {
  skill_level: [],
  plane: [],
  mechanics: [],
  laterality: [],
  body_region: [],
};

export const exerciseFilters = {
  skill_level: {
    label: "Skill Level",
    options: [
      { label: "Beginner", value: "beginner" },
      { label: "Novice", value: "novice" },
      { label: "Intermediate", value: "intermediate" },
      { label: "Advanced", value: "advanced" },
    ] satisfies FilterOption<SkillLevel>[],
  },

  body_region: {
    label: "Body Region",
    options: [
      { label: "Upper Body", value: "upper body" },
      { label: "Core", value: "core" },
      { label: "Full Body", value: "full body" },
      { label: "Lower Body", value: "lower body" },
    ] satisfies FilterOption<BodyRegion>[],
  },

  plane: {
    label: "Plane",
    options: [
      { label: "Sagittal Plane", value: "sagittal plane" },
      { label: "Transverse Plane", value: "transverse plane" },
      { label: "Frontal Plane", value: "frontal plane" },
      { label: "Multiplanar", value: "multiplanar" },
    ] satisfies FilterOption<Plane>[],
  },

  mechanics: {
    label: "Mechanics",
    options: [
      { label: "Isolation", value: "isolation" },
      { label: "Compound", value: "compound" },
    ] satisfies FilterOption<Mechanics>[],
  },

  laterality: {
    label: "Laterality",
    options: [
      { label: "Contralateral", value: "contralateral" },
      { label: "Bilateral", value: "bilateral" },
      { label: "Unilateral", value: "unilateral" },
      { label: "Ipsilateral", value: "ipsilateral" },
    ] satisfies FilterOption<Laterality>[],
  },
} as const;

// {
//   "exercises": [
//     {
//       "id": "aa9df725-4fd4-4e83-9670-bda9a95d6093",
//       "exercise_name": "Barbell Feet Elevated Glute Bridge",
//       "short_demo_url": "https://youtu.be/mVzkA_m7I8k?si=nz9dAss-NvLHBUln"
//     },
//     {
//       "id": "3f0c0c6d-fee4-4dbd-a056-6fab34846eb7",
//       "exercise_name": "Barbell Glute Bridge",
//       "short_demo_url": "https://youtu.be/6EhYj5eSngY"
//     },
// ]
// }

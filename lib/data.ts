import type { GoalValue, FitnessLevel } from "@/types/profile";

export const GOALS: { value: GoalValue; label: string }[] = [
  { value: "lose-weight", label: "Lose Weight" },
  { value: "tone-muscle", label: "Tone Muscle" },
  { value: "build-strength", label: "Build Strength & Muscle" },
  { value: "endurance", label: "Train for an Event or Build Endurance" },
  { value: "mobility", label: "Improve Mobility & Flexibility" },
  { value: "general", label: "General Health & Wellness" },
];

export const FITNESS_LEVELS: {
  value: FitnessLevel;
  label: string;
  description: string;
}[] = [
  {
    value: "beginner",
    label: "Beginner",
    description: "Little to no exercise experience",
  },
  {
    value: "intermediate",
    label: "Intermediate",
    description: "Work out 1–3 times per week",
  },
  {
    value: "advanced",
    label: "Advanced",
    description: "Train 4+ times per week consistently",
  },
  {
    value: "athlete",
    label: "Athlete",
    description: "Competitive or sport-specific training",
  },
];

// export const COACHES: Coach[] = [
//   {
//     id: "alex",
//     initials: "AJ",
//     name: "Alex Johnson",
//     specialty: "Strength & Conditioning · 6 yrs exp",
//     tags: ["Strength", "Fat loss", "HIIT"],
//     avatarBg: "bg-red-50",
//     avatarColor: "text-red-700",
//   },
//   {
//     id: "priya",
//     initials: "PM",
//     name: "Priya Mehta",
//     specialty: "Mobility & Movement · 8 yrs exp",
//     tags: ["Mobility", "Yoga", "Recovery"],
//     avatarBg: "bg-blue-50",
//     avatarColor: "text-blue-700",
//   },
//   {
//     id: "marcus",
//     initials: "MT",
//     name: "Marcus Torres",
//     specialty: "Endurance & Athletic Performance · 10 yrs exp",
//     tags: ["Running", "Endurance", "Sport"],
//     avatarBg: "bg-green-50",
//     avatarColor: "text-green-700",
//   },
// ];

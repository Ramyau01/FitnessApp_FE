import type { ExerciseBlock } from "@/types/workoutblocks";
import type { SectionKey } from "./workoutProgram";
export interface WorkoutDraftPayload {
  clientUserId: string;
  title: string | null;
  planId: string; // new: outer plan this draft belongs to
  sectionKey: SectionKey; // new: which section of the plan
  exerciseBlocks: ExerciseBlock[];
  /** null on the very first save, otherwise the version the server last returned */
  version: number | null;
}

export interface WorkoutDraftResponse {
  id: string;
  clientUserId: string;
  planId: string;
  weekId: string;
  sectionKey: SectionKey;
  title: string | null;
  exerciseBlocks: ExerciseBlock[];
  version: number;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

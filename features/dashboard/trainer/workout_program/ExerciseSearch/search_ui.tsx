import ExerciseLibraryContent from "./search_content";
import { ExerciseFilterProvider } from "@/context/ExerciseFilterContext";
export const ExerciseLibrary = ({ onAddExercise }) => {
  return (
    <ExerciseFilterProvider>
      <ExerciseLibraryContent onAddExercise={onAddExercise} />
    </ExerciseFilterProvider>
  );
};

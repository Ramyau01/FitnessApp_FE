import ExerciseLibraryContent from "./ExerciseLibraryContent";
import { ExerciseFilterProvider } from "@/context/ExerciseFilterContext";
export const ExerciseLibrary = ({ setIsSaved, setExercises }) => {
  return (
    <ExerciseFilterProvider>
      <ExerciseLibraryContent
        setIsSaved={setIsSaved}
        setExercises={setExercises}
      />
    </ExerciseFilterProvider>
  );
};

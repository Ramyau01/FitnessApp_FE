import { PaginatedExerciseSummaryResponse } from "@/types/exercise";
import ExerciseLibraryUI from "./ExerciseLibraryUI";

const ExerciseTable = async ({
  exercises_list,
}: {
  exercises_list: PaginatedExerciseSummaryResponse;
}) => {
  return (
    <ExerciseLibraryUI
      exerciseDetails={exercises_list.exercises}
      totalPages={exercises_list.total_pages}
    ></ExerciseLibraryUI>
  );
};

export default ExerciseTable;

{
  /* <Suspense key={query + currentPage} fallback={<SkeletonCard />}>
  <div className="flex w-full flex-col gap-4  sm:flex-row">
    <div className="min-w-0 flex-1">
      <ExerciseLibraryUI
        exerciseDetails={exercises_list.exercises}
        totalPages={exercises_list.total_pages}
      ></ExerciseLibraryUI>
    </div>
  </div>
</Suspense>; */
}

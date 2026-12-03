import { Suspense } from "react";

import { SkeletonCard } from "@/components/ui/skeletons";
import ExerciseTable from "@/components/ExerciseTable";
import { FilterDrawer } from "@/components/ui/filter-drawer";
import { auth } from "@clerk/nextjs/server";
import { exerciseAPI } from "@/lib/api/exercise";
import { aiAPI } from "@/lib/api/ai";
import EmptyState from "@/components/EmptyState";
import { AiSearchInput } from "@/features/dashboard/trainer/exercise_library/components/AIPrompt";
import {
  ExerciseFilters,
  SkillLevel,
  BodyRegion,
  Plane,
  Mechanics,
  Laterality,
} from "@/types/exercise";
import { ExercisesAIResponse } from "@/types/exercise";
import { AiAssistantDrawer } from "@/features/dashboard/trainer/exercise_library/components/AIChatAssistant";
import ExerciseSearch from "@/features/dashboard/trainer/exercise_library/components/ExerciseSearch";
import SearchWithAskAi from "@/features/dashboard/trainer/exercise_library/components/SearchWithAskAI";
import AIExerciseTable from "@/features/dashboard/trainer/exercise_library/components/AIExerciseTable";
import TwoRowVideoCarousel from "@/features/dashboard/trainer/exercise_library/components/AIExerciseTable";
type Props = {
  searchParams?: Promise<{
    mode?: "exercise" | "ai";
    prompt?: string;
    cache?: string;
    query?: string;
    page?: string;
    skill_level?: string | string[];
    body_region?: string | string[];
    plane?: string | string[];
    mechanics?: string | string[];
    laterality?: string | string[];
  }>;
};
const page = async ({ searchParams }: Props) => {
  const params = (await searchParams) ?? {};
  const currentPage = Number(params.page) || 1;
  const query = params.query ?? "";
  const mode = params.mode ?? "exercise";
  const aiPrompt = params.prompt ?? "";
  const cache = params.cache ?? "false";
  const { getToken } = await auth();
  const token = await getToken();
  const filters: ExerciseFilters = {
    skill_level: toArray(params.skill_level) as SkillLevel[],
    body_region: toArray(params.body_region) as BodyRegion[],
    plane: toArray(params.plane) as Plane[],
    mechanics: toArray(params.mechanics) as Mechanics[],
    laterality: toArray(params.laterality) as Laterality[],
  };
  function toArray(value?: string | string[]) {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  }
  const paginated_exercise_list =
    mode === "exercise"
      ? await exerciseAPI.getFilteredExercises(
          currentPage,
          token,
          query,
          filters
        )
      : null;

  // Fetch the cached conditions list
  const cached_conditions_data =
    mode === "ai" ? await aiAPI.getCachedConditions(token) : null;
  console.log("cached conditions server component: ", cached_conditions_data);
  //Fetch cached exercise list
  const cached_exercises_data =
    mode === "ai" && aiPrompt && cache === "true"
      ? await aiAPI.getCachedExercises(token, aiPrompt)
      : null;
  //Fetch exercise list based on AI Prompt
  const ai_exercises_data: ExercisesAIResponse | null =
    mode === "ai" && aiPrompt && cache === "false"
      ? await aiAPI.ai_getExercises(token, aiPrompt)
      : null;

  return (
    <div className="flex flex-col w-full relative">
      <div className="flex flex-row gap-3">
        <div className="flex-1 max-w-2xl">
          <ExerciseSearch></ExerciseSearch>
        </div>
        <div>
          {/* className={mode === "exercise" ? "block" : "hidden"} */}
          <FilterDrawer />
        </div>
        <div>
          <AiAssistantDrawer
            ai_cache={cached_conditions_data?.condition ?? []}
          ></AiAssistantDrawer>
        </div>
      </div>
      {/* <div className="flex flex-row gap-2 items-center">
        <AiSearchInput
          ai_cache={cached_conditions_data?.condition}
        ></AiSearchInput>
        {mode === "exercise" && (
          <div className="block">
            <FilterDrawer />
          </div>
        )}

        <AiAssistantDrawer></AiAssistantDrawer>
      </div> */}

      {mode === "ai" ? (
        // <Suspense key={aiPrompt} fallback={<SkeletonCard />}>
        <Suspense key={query} fallback={<SkeletonCard />}>
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <div className="min-w-0 flex-1">
              {/* cached_exercises_data will be displayed here */}
              {cache === "true" ? (
                <TwoRowVideoCarousel
                  ai_response={cached_exercises_data!}
                ></TwoRowVideoCarousel>
              ) : (
                <TwoRowVideoCarousel
                  ai_response={ai_exercises_data!}
                ></TwoRowVideoCarousel>
              )}
            </div>
          </div>
        </Suspense>
      ) : paginated_exercise_list &&
        paginated_exercise_list.exercises.length === 0 ? (
        <EmptyState>
          <p>There are no exercise by name {query}</p>
        </EmptyState>
      ) : (
        <Suspense key={query + currentPage} fallback={<SkeletonCard />}>
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <div className="min-w-0 flex-1">
              <ExerciseTable exercises_list={paginated_exercise_list!} />
            </div>
          </div>
        </Suspense>
      )}
    </div>
  );
};
export default page;

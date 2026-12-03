import { apiClient } from "./fastapi_client";
import { PaginatedExerciseSummaryResponse } from "@/types/exercise";
import { ExerciseFilters } from "@/types/exercise";
export const exerciseAPI = {
  //get all the exercises (summary) - only video url and video name
  async getFilteredExercises(
    page: number,
    token: string | null,
    query: string | null = null,
    filters: ExerciseFilters
  ): Promise<PaginatedExerciseSummaryResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }

    const ITEMS_PER_PAGE = 8;

    // const skip = page * ITEMS_PER_PAGE;
    const skip = (page - 1) * ITEMS_PER_PAGE;

    const params = new URLSearchParams();
    params.set("limit", ITEMS_PER_PAGE.toString());
    params.set("skip", skip.toString());
    // Search
    if (query) {
      params.set("query", query);
    }
    // Filters
    filters?.skill_level?.forEach((value) => {
      params.append("skill_level", value);
    });

    filters?.body_region?.forEach((value) => {
      params.append("body_region", value);
    });

    filters?.plane?.forEach((value) => {
      params.append("plane", value);
    });

    filters?.mechanics?.forEach((value) => {
      params.append("mechanics", value);
    });

    filters?.laterality?.forEach((value) => {
      params.append("laterality", value);
    });

    return apiClient<PaginatedExerciseSummaryResponse>(
      `/exercises/filter-exercises?${params.toString()}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
};

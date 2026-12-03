import { apiClient } from "./fastapi_client";
import { ExercisesAIResponse, ConditionResult } from "@/types/exercise";
export const aiAPI = {
  //get all the conditions from the cache
  async getCachedConditions(token: string | null): Promise<ConditionResult> {
    if (!token) {
      throw new Error("No auth token available");
    }
    const result = await apiClient<string[]>("/ai/condition/", {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // export type ConditionItem = {
    //   condition_name: string;
    //   condition_description: string;
    // };
    // export type ConditionResult = {
    //   condition: ConditionItem[];
    // };

    const modified_conditions = result.map((condition) => ({
      condition_name: condition,
      condition_description: `Exercises safe for ${condition}`,
    }));

    return { condition: modified_conditions };
  },
  //get the exercise results after AI query
  //get all the exercises by condition (summary) - only video url and video name
  async getCachedExercises(
    token: string | null,
    condition: string
  ): Promise<ExercisesAIResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }

    return apiClient<ExercisesAIResponse>(`/ai/exercises/${condition}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async ai_getExercises(
    token: string | null,
    prompt: string
  ): Promise<ExercisesAIResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }

    return apiClient<ExercisesAIResponse>(
      `/ai/conditions/profile?user_input=${encodeURIComponent(prompt)}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      undefined,
      30_000
    );
  },
};

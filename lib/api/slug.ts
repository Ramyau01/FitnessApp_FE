import { trainerAPI } from "./trainers";
import { APIError } from "./fastapi_client";

export async function validateSlug(
  slug: string
): Promise<{ exists: boolean } | { error: string }> {
  try {
    const response = await trainerAPI.getSlugAvailability(slug);

    return response;
  } catch (error) {
    if (error instanceof APIError) return { error: error.message };
    return { error: "Could not reach server" };
  }
}

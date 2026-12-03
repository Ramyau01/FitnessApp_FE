import { UUID } from "crypto";
import { apiClient } from "./fastapi_client";
import {
  TrainerSignupData,
  TrainerSignupResponse,
  TrainerResponse,
} from "@/types/trainer";

import { ClientProfileRead } from "@/types/profile.types";
import { TrainerClientsResponse, PaginatedResponse } from "@/types/membership";
import {
  WorkoutDraftPayload,
  WorkoutDraftResponse,
  WorkoutDraftSaveRequest,
} from "@/types/workoutDraft";

import {
  WorkoutPlanCreateRequest,
  WorkoutPlanResponse,
  WorkoutPlanUpdateRequest,
  WorkoutProgramResponse,
  WorkoutWeekCreate,
  WorkoutWeekResponse,
} from "@/types/workoutProgram";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const trainerAPI = {
  async createTrainer(data: TrainerSignupData): Promise<TrainerSignupResponse> {
    return apiClient<TrainerSignupResponse>("/trainers/signup", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  async getSlugAvailability(slug: string): Promise<{ exists: boolean }> {
    return apiClient<{ exists: boolean }>(
      `/trainers/check-slug-exists/${slug}`,
      {
        method: "GET",
        cache: "no-store",
      }
    );
  },

  async checkUsernameAvailability(username: string): Promise<boolean> {
    const response = await fetch(
      `${API_BASE_URL}/trainers/check-username/${username}`
    );
    const data = await response.json();
    return data.available;
  },

  async getTrainerByUserId(clerkUserId: string): Promise<boolean> {
    try {
      const data = await apiClient<{ exists: boolean }>(
        `/trainers/exists/${clerkUserId}`,
        {
          method: "GET",
        }
      );
      return data.exists;
    } catch {
      return false;
    }
  },
  async getTrainerBySlug(slug: string): Promise<{
    exists: boolean;
    trainer_id: UUID | null;
    slug: string | null;
  }> {
    try {
      const data = await apiClient<{
        exists: boolean;
        trainer_id: UUID | null;
        slug: string | null;
      }>(`/trainers/check-slug-exists/${slug}`, {
        method: "GET",
        cache: "no-store",
      });

      console.log("trainer data:", data);

      if (!data.exists) {
        return { exists: false, trainer_id: null, slug: null };
      }
      return {
        exists: data.exists,
        trainer_id: data.trainer_id, // UUID or null
        slug: data.slug, // string or null
      };
    } catch (error) {
      console.error("Error fetching trainer by slug:", error);
      return { exists: false, trainer_id: null, slug: null };
    }
  },
  //get trainer by trainer id
  async getTrainerDetails(trainer_id: string): Promise<TrainerResponse> {
    //Fetch all the records related to trainer  from trainer table and user table

    return apiClient<TrainerResponse>(`/trainers/${trainer_id}`, {
      method: "GET",
      cache: "no-store",
    });
  },
  //get trainer by User id
  async getTrainerDetailsByUserId(user_id: string): Promise<TrainerResponse> {
    //Fetch all the records related to trainer  from trainer table and user table

    return apiClient<TrainerResponse>(`/trainers/id/${user_id}`, {
      method: "GET",
      cache: "no-store",
    });
  },

  //get all the clients under the trainer
  async fetchClients(
    trainer_user_id: string,
    token: string | null
  ): Promise<TrainerClientsResponse> {
    //Fetch all the records related to trainer  from trainer table and user table
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<TrainerClientsResponse>(
      `/trainers/fetch-clients/${trainer_user_id}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async fetchPaginatedClients(
    trainer_user_id: string,
    page: number,
    token: string | null,
    query: string | null = null
  ): Promise<PaginatedResponse> {
    const ITEMS_PER_PAGE = 6;

    // const skip = page * ITEMS_PER_PAGE;
    const skip = (page - 1) * ITEMS_PER_PAGE;

    if (!token) {
      throw new Error("No auth token available");
    }

    return apiClient<PaginatedResponse>(
      `/trainers/fetch-clients/${trainer_user_id}/clients?limit=${ITEMS_PER_PAGE}&skip=${skip}&query=${query}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async getClientProfile(
    user_id: string,
    id: string,
    token: string | null
  ): Promise<ClientProfileRead> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<ClientProfileRead>(
      `/trainers/${user_id}/clients/${id}/profile`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async createWorkoutDraft(
    first_draft: WorkoutDraftPayload,
    token: string | null
  ): Promise<WorkoutDraftResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutDraftResponse>("/drafts/create", {
      method: "POST",
      body: JSON.stringify(first_draft),
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async patchWorkoutDraft(
    draft_id: string,
    payload: WorkoutDraftPayload,
    token: string | null
  ): Promise<WorkoutDraftResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutDraftResponse>(`/drafts/${draft_id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async getWorkoutDraft(
    client_user_id: string,
    draft_id: string,
    token: string | null
  ): Promise<WorkoutDraftResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutDraftResponse>(
      `/drafts/${client_user_id}/draft/${draft_id}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async getAllWorkoutDrafts(
    client_user_id: string,
    token: string | null
  ): Promise<WorkoutDraftResponse[]> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutDraftResponse[]>(`/drafts/${client_user_id}/all`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  async deleteWorkoutDraft(
    draftId: string,
    token: string | null
  ): Promise<void> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<void>(`/drafts/${draftId}`, {
      method: "DELETE",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async getWorkoutProgram(
    client_user_id: string,
    token: string
  ): Promise<WorkoutProgramResponse> {
    return apiClient<WorkoutProgramResponse>(`/program/${client_user_id}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  async initializeWorkoutProgram(
    client_user_id: string,
    token: string
  ): Promise<WorkoutProgramResponse> {
    return apiClient<WorkoutProgramResponse>(
      `/program/${client_user_id}/initialize`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async addWorkoutWeek(
    client_user_id: string,
    payload: WorkoutWeekCreate,
    token: string
  ): Promise<WorkoutWeekResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutWeekResponse>(`/program/${client_user_id}/weeks`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  async deleteWorkoutWeek(
    client_id: string,
    week_id: string,
    token: string
  ): Promise<void> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<void>(`/program/client/${client_id}/week/${week_id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async addWorkoutPlan(
    client_user_id: string,
    payload: WorkoutPlanCreateRequest,
    token: string
  ): Promise<WorkoutPlanResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutPlanResponse>(`/program/${client_user_id}/plans`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  async patchWorkoutPlan(
    client_user_id: string,
    plan_id: string,
    payload: WorkoutPlanUpdateRequest,
    token: string
  ): Promise<WorkoutPlanResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<WorkoutPlanResponse>(
      `/program/${client_user_id}/plans/${plan_id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );
  },
  async deleteWorkoutPlan(
    client_user_id: string,
    plan_id: string,
    token: string
  ): Promise<void> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<void>(`/program/${client_user_id}/plans/${plan_id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

const ITEMS_PER_PAGE = 6;
export async function fetchFilteredClients(
  trainer_user_id: string,
  token: string | null,
  query: string,
  currentPage: number
) {
  const skip = (currentPage - 1) * ITEMS_PER_PAGE;
  const res = await trainerAPI.fetchClients(trainer_user_id, token);

  const filteredUsers = res.filter((client_detail) =>
    client_detail.client.first_name.toLowerCase().includes(query.toLowerCase())
  );
  console.log("total filtered users ", filteredUsers.length);
  // ✅ Apply pagination AFTER filtering
  const paginatedUsers = filteredUsers.slice(skip, skip + ITEMS_PER_PAGE);
  return paginatedUsers;
}

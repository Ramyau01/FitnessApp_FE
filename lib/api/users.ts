import { apiClient } from "./fastapi_client";

export interface HealthCheckResponse {
  status: string;
  service: string;
}

export interface UserSignupData {
  clerk_user_id: string;
  email: string;
  username?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  phone_number?: string | null;
  trainer_id: string;
  public_slug: string;
}

export interface UserSignupResponse {
  id: string;
  clerk_user_id: string;
  trainer_id: string;
  role: string;
  email: string;
  username: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  public_slug: string;
  is_active: boolean;
  created_at: string;
}

export interface UserResponse {
  id: string;
  clerk_user_id: string;
  trainer_id: string;
  role: string;
  email: string;
  username: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  public_slug: string;
  is_active: boolean;
  created_at: string;
}

export const usersAPI = {
  async getClientByUserId(userId: string): Promise<UserSignupResponse> {
    return apiClient<UserSignupResponse>(`/users/${userId}`, {
      method: "GET",
    });
  },
  async signup(data: UserSignupData): Promise<UserSignupResponse> {
    return apiClient<UserSignupResponse>("/users/signup", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  async ClerkIdexists(clerkUserId: string): Promise<boolean> {
    try {
      const data = await apiClient<{ exists: boolean }>(
        `/users/exists/${clerkUserId}`,
        {
          method: "GET",
        }
      );
      return data.exists;
    } catch {
      return false;
    }
  },
  async getUserByClerkId(clerkUserId: string): Promise<UserResponse> {
    return apiClient<UserResponse>(`/users/clerk/${clerkUserId}`, {
      method: "GET",
    });
  },
};

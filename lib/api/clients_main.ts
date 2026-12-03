import { apiClient } from "./fastapi_client";
import { ClientProfileCreate } from "./onboarding_client";

export const clientsAPI = {
  async saveClientProfile(
    data: ClientProfileCreate,
    userId: string,
    token: string | null
  ): Promise<{ saved: boolean }> {
    return apiClient<{ saved: boolean }>(`/client/${userId}/profile`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  },
};

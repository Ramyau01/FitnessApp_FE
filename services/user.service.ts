import { apiClient } from "@/lib/api/fastapi_client";

export const bookingService = {
  getAll: () => apiClient("/bookings"),
  create: (data: any) =>
    apiClient("/bookings", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

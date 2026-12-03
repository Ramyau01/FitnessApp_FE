import { apiClient } from "./fastapi_client";

export interface NotificationCountResponse {
  unread_count: number;
}
enum NotificationPriority {
  critical = "Critical",
  important = "Important",
  informational = "Informational",
}

enum NotificationType {
  NEW_CLIENT_ONBOARDED = "new_client_onboarded",
  // add other notification types as defined in your FastAPI enum

  // Important
  new_client_registered = "new_client_registered",
  new_client_onboarded = "new_client_onboarded",
  ai_summary_ready = "ai_summary_ready",
  workout_ready = "workout_ready",
  progress_ready = "progress_ready",
  client_updated = "client_updated",

  // Critical
  medical_update = "medical_update",
  exercise_contraindication = "exercise_contraindication",
  client_injury = "client_injury",

  // Informational
  weekly_progress = "weekly_progress",
  goal_achieved = "goal_achieved",
  new_milestone = "new_milestone",
}
export interface NotificationResponse {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  action_url: string | null;
  reference_id: string | null;
  recipient_id: string | null;
  is_read: boolean;
  priority: NotificationPriority;
  created_at: string;
}

export type NotificationListResponse = NotificationResponse[];

export const notificationsAPI = {
  async getUnreadNotifyCount(
    token: string | null
  ): Promise<NotificationCountResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<NotificationCountResponse>(`/notifications/unread-count`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async getNotificationCount(
    user_id: string,
    token: string | null
  ): Promise<NotificationCountResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<NotificationCountResponse>(
      `/notifications/${user_id}/count`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },
  async getNotificationList(
    user_id: string,
    token: string | null
  ): Promise<NotificationListResponse> {
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<NotificationListResponse>(`/notifications/${user_id}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  async getNotificationUsingToken(
    token: string | null
  ): Promise<NotificationListResponse> {
    console.log("the token is: ", token);
    if (!token) {
      throw new Error("No auth token available");
    }
    return apiClient<NotificationListResponse>(`/notifications/me`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};

// markNotificationRead();

// markAllNotificationsRead();

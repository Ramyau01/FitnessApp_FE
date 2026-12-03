import { clientsAPI } from "./clients_main";
import {
  OnboardingFormDataType,
  ClientProfileRead,
} from "@/types/profile.types";

export type ClientProfileCreate = {
  onboarding_answers: OnboardingFormDataType;
};

type SaveClientProfileResponse = {
  saved: boolean;
  id?: string;
  message?: string;
};

export async function saveClientProfile(
  data: ClientProfileCreate,
  userId: string,
  token: string | null
): Promise<SaveClientProfileResponse> {
  return clientsAPI.saveClientProfile(data, userId, token);
}

export async function getClientProfile(
  id: string,
  token: string | null
): Promise<ClientProfileRead> {
  return clientsAPI.getClientProfile(id, token);
}

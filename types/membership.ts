import { User } from "@/types/users";
export interface UserTrainerMembership {
  id: string;
  trainer_id: string;
  client_id: string;
  payment_status: string;
  start_date: string;
  end_date: string | null;
  created_at: string;
}
export type TrainerClient = {
  membership: UserTrainerMembership;
  client: User;
};
export type TrainerClientsResponse = TrainerClient[];

export type PaginatedResponse = {
  items: TrainerClientsResponse;
  total_pages: number;
  total_clients: number;
  limit: number;
  skip: number;
};

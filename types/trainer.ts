export interface TrainerSignupData {
  clerk_user_id: string;
  email: string;
  username?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  phone_number?: string | null;
  public_slug: string;
}

export interface TrainerSignupResponse {
  user: {
    id: string;
    clerk_user_id: string;
    email: string;
    username: string;
    role: string;
    first_name?: string;
    last_name?: string;
    is_active: boolean;
    created_at: string;
  };
  trainer: {
    id: string;
    user_id: string;
    public_slug: string;
    created_at: string;
  };
}

export interface TrainerResponse {
  user: {
    id: string;
    clerk_user_id: string;
    email: string;
    username: string;
    role: string;
    first_name?: string;
    last_name?: string;
    is_active: boolean;
    created_at: string;
  };
  trainer: {
    id: string;
    user_id: string;
    public_slug: string;
    created_at: string;
  };
  //user-trainer-membership records
}

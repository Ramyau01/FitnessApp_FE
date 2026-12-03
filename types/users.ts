export type User = {
  id: string;
  clerk_user_id: string;
  email: string;
  username: string | null;
  first_name: string;
  last_name: string;
  role: "trainer" | "client";
  phone_number: string | null;
  is_active: boolean;
  is_verified: boolean;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  trainer: string | null;
  last_login: string | null;
};

// pydantic schema - trainer: Optional[TrainerSummary] = None
// class TrainerSummary(BaseModel):
//     id: uuid.UUID
//     public_slug: str

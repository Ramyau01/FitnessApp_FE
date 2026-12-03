import { auth } from "@clerk/nextjs/server";
import { trainerAPI } from "@/lib/api/trainers";
import { usersAPI } from "@/lib/api/users";

export async function getCurrentTrainer() {
  const { userId } = await auth();
  if (!userId) return null;

  return trainerAPI.getTrainerByUserId(userId);
}

export async function getCurrentClient() {
  const { userId } = await auth();
  if (!userId) return null;

  return usersAPI.getClientByClerkId(userId);
}

//  const trainer = await getCurrentTrainer();
//  if (!trainer) return { error: "Unauthorized" };
//  const client = await getCurrentClient();
//  if (!client) return { error: "Unauthorized" };

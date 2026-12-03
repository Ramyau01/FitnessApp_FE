"use server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { trainerAPI } from "@/lib/api/trainers";
import { usersAPI } from "@/lib/api/users";
import { notFound } from "next/navigation";
//import { ApiError } from "next/dist/server/api-utils";

import { APIError } from "@/lib/api/fastapi_client";

export async function saveTrainerProfile(slug: string) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return { error: "Unauthorized" };
  }
  //check if string is empty, null, undefined,0,Nan
  if (!slug || slug.trim().length === 0) {
    return { error: "Slug is required" };
  }
  let trainer_id: string;
  try {
    const response = await trainerAPI.createTrainer({
      clerk_user_id: userId,
      email: user.emailAddresses[0]?.emailAddress,
      username: user.username ?? null,
      first_name: user.firstName ?? null,
      last_name: user.lastName ?? null,
      phone_number: user.primaryPhoneNumber?.phoneNumber ?? null,
      public_slug: slug.trim(),
    });
    console.log("[saveTrainerProfile] response:", JSON.stringify(response));
    trainer_id = response.trainer.user_id;
  } catch (error) {
    console.error("[saveTrainerProfile] raw error:", error);
    console.error("[saveTrainerProfile] error type:", error?.constructor?.name);
    console.error(
      "[saveTrainerProfile] is APIError:",
      error instanceof APIError
    );
    if (error instanceof APIError) {
      return { error: error.message };
    }

    return { error: "Could not reach server" };
  }
  //redirect to specific trainer , use uuid
  //fetch trainer id, pass it here
  redirect(`/dashboard/trainer/${trainer_id}`);
}

export async function saveClientProfile(
  trainerId: string,
  trainerName: string
) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return { error: "Unauthorized" };
  }
  //check if the trainer already has a slug
  let client_id: string;

  try {
    const response = await usersAPI.signup({
      clerk_user_id: userId,
      email: user.emailAddresses[0]?.emailAddress,
      username: user.username ?? null,
      first_name: user.firstName ?? null,
      last_name: user.lastName ?? null,
      phone_number: user.primaryPhoneNumber?.phoneNumber ?? null,
      trainer_id: trainerId,
      public_slug: trainerName,
    });
    console.log("[saveClientProfile] response:", JSON.stringify(response));
    client_id = response.id;
  } catch (error) {
    console.error("[saveClientProfile] raw error:", error);
    console.error("[saveClientProfile] error type:", error?.constructor?.name);
    console.error(
      "[saveClientProfile] is APIError:",
      error instanceof APIError
    );
    if (error instanceof APIError) {
      return { error: error.message };
    }
    return { error: "Could not reach server" };
  }

  redirect(`/dashboard/client/${client_id}/`);
}

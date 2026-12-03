"use server";
import { cookies } from "next/headers";

export async function clearSessionCookies() {
  console.log("[clearSessionCookies] executed");
  const cookieStore = await cookies();
  const hasCookies =
    cookieStore.get("trainer_id") ||
    cookieStore.get("slug") ||
    cookieStore.get("signup_role");

  if (hasCookies) {
    cookieStore.delete("trainer_id");
    cookieStore.delete("slug");
    cookieStore.delete("signup_role");
    console.log("[clearSessionCookies] client cookies cleared");
  }
}

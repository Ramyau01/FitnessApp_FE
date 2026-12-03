import { auth, currentUser } from "@clerk/nextjs/server";
import SignUpCompleteForm from "./TrainerSignUpComplete";
import { redirect } from "next/navigation";
import { trainerAPI } from "@/lib/api/trainers";
import { cookies } from "next/headers";
import { saveClientProfile } from "./action";
const SignUpComplete = async () => {
  const { userId } = await auth();
  const user = await currentUser();
  const cookieStore = await cookies();
  const trainerIdCookie = cookieStore?.get("trainer_id");
  const trainerId = trainerIdCookie?.value;
  const signupRole = cookieStore.get("signup_role")?.value;

  if (!userId || !user) {
    redirect("/sign-up");
  }
  console.log("[signup-complete]", { trainerId, signupRole });

  // Client signup — trainer_id cookie was set by middleware
  //client api
  if (signupRole === "client" && trainerId) {
    const trainer_slug = cookieStore.get("slug")?.value ?? "";
    if (!trainer_slug) redirect("/error");
    const result = await saveClientProfile(trainerId, trainer_slug);

    if (result?.error) redirect("/error");
  }

  // Trainer signup — no trainer_id cookie, signupRole === 'trainer'

  return (
    <SignUpCompleteForm
      firstName={user.firstName}
      lastName={user.lastName}
    ></SignUpCompleteForm>
  );
};
export default SignUpComplete;

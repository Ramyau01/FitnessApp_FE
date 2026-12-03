import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import OnboardingForm from "@/features/dashboard/client/profile/OnBoardingForm";
const CreateProfile = async ({
  params,
}: {
  params: Promise<{ userid: string }>;
}) => {
  const { userId } = await auth();
  // const { getToken } = await auth();
  // const token = await getToken();
  const user = await currentUser();
  const { userid } = await params;

  //delete later
  // if (token) {
  //   const payload = JSON.parse(atob(token.split(".")[1]));
  //   console.log("current UTC time is", new Date().toUTCString());
  //   console.log(
  //     "the expiry date for the token is",
  //     new Date(payload.exp * 1000).toUTCString()
  //   );
  // }

  if (!userId || !user) {
    redirect("/sign-up");
  }
  return (
    <div>
      <OnboardingForm clientid={userid}></OnboardingForm>
    </div>
  );
};
export default CreateProfile;

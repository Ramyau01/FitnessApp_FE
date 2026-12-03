import { auth } from "@clerk/nextjs/server";
import { UserResponse, usersAPI } from "@/lib/api/users";
import { redirect } from "next/navigation";
const page = async () => {
  const { userId } = await auth();
  //   const user = await currentUser();

  // Already signed in — redirect to their dashboard

  if (userId) {
    let user: UserResponse;
    try {
      user = await usersAPI.getUserByClerkId(userId);
      console.log("RESULT:User- ", user);
    } catch {
      redirect("/sign-up");
    }
    if (user?.role === "trainer") redirect(`/dashboard/trainer/${user.id}`);
    if (user?.role === "client") redirect(`/dashboard/client/${user.id}`);
  } else {
    redirect("/sign-up");
  }
  return <div>page</div>;
};
export default page;

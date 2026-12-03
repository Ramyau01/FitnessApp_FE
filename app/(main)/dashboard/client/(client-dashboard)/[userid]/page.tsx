import { usersAPI } from "@/lib/api/users";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
export default async function ClientDashboard({
  params,
}: {
  params: Promise<{ userid: string }>;
}) {
  //userId - clerkid
  const { userId } = await auth();
  //userid - user uuid
  const { userid } = await params;

  if (!userId) redirect("/sign-in");

  // Fetch by your DB id, then verify the clerk_user_id matches the session

  const client = await usersAPI.getClientByUserId(userid);
  if (!client || client.clerk_user_id !== userId) redirect("/error");
  return (
    <ul>
      <li>
        <h1 className="font-bold">CLIENT Main DASHBOARD</h1>
      </li>
      <li>service</li>
      <li>status</li>
      <li>This is the dashboard which the client sees when he login</li>
    </ul>
  );
}

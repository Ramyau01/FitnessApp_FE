import { trainerAPI } from "@/lib/api/trainers";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function TrainerDashboard({
  params,
}: {
  params: Promise<{ userid: string }>;
}) {
  const { userId } = await auth();
  const { userid } = await params;
  const { getToken } = await auth();
  const token = await getToken();
  //userId here is clerk uuid
  if (!userId) redirect("/sign-up");

  // const trainer = await trainerAPI.getTrainerByUserId(userId);
  // if (!trainer || trainer.clerk_user_id !== userId) redirect("/error");
  console.log("TrainerDashboard| the user_id is:", userid);
  const result = await trainerAPI.getTrainerDetailsByUserId(userid);
  const { trainer, user } = result;
  const client_results = await trainerAPI.fetchClients(userid, token);
  console.log("TrainerDashboard| the clients fetched are:", client_results);
  return (
    <div>
      <h1 className="font-bold">trainer dashboard - main</h1>
      <p>slug: {trainer.public_slug}</p>
      <p>user_id: {trainer.user_id}</p>
      <p>
        Trainer name: {user.first_name} {user.last_name}
      </p>
      <div>
        <ul>
          <li> - Add Recent clients table</li>
        </ul>
      </div>
    </div>
  );
}
export default TrainerDashboard;

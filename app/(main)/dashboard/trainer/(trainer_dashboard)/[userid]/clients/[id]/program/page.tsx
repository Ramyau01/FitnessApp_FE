// import { WorkoutBuilder } from "@/features/dashboard/trainer/workout_program/WorkoutPlan/Builder";
import Main from "@/features/dashboard/workout/main";
import { auth } from "@clerk/nextjs/server";
interface Props {
  params: Promise<{ userid: string; id: string }>;
}
const WorkoutPlan = async ({ params }: Props) => {
  // userid - trainerid
  //id - clientid

  const { userid, id } = await params;
  const { getToken } = await auth();
  const token = await getToken();
  console.log(token);
  console.log(userid);
  console.log(id);

  // const Plans = await trainerAPI.getClientPlans(userid, id, planid, token);
  return <Main clientUserId={id} token={token}></Main>;
};
export default WorkoutPlan;

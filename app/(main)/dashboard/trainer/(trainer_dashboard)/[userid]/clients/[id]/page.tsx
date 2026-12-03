import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import { Analytics } from "@/features/dashboard/components/analytics";
// import { Overview } from "@/features/dashboard/components/overview";
// import { RecentSales } from "@/features/dashboard/components/recent-clients";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardTabs } from "@/features/dashboard/components/tabs";
import { TabsCarousel } from "@/features/dashboard/components/carousel";
import { auth } from "@clerk/nextjs/server";
import { trainerAPI } from "@/lib/api/trainers";

interface Props {
  params: Promise<{ userid: string; id: string }>;
}

const ClientOverviewDashboard = async ({ params }: Props) => {
  const { userid, id } = await params;
  const { getToken } = await auth();
  const token = await getToken();
  const Profiledata = await trainerAPI.getClientProfile(userid, id, token);
  console.log(Profiledata);

  return (
    <>
      {/* Desktop tabs */}
      <div className=" hidden sm:flex">
        <DashboardTabs profileData={Profiledata} />
      </div>
      {/* Mobile tabs - carousel */}
      <div className="flex sm:hidden  justify-center items-center w-full  ">
        <TabsCarousel profileData={Profiledata} />
      </div>
    </>
  );
};
export default ClientOverviewDashboard;

//  <div className="flex flex-col">
//     <div className="mb-2 flex items-center justify-between">
//       <h1 className="text-xl md:text-2xl font-bold tracking-tight">
//         {Profiledata.first_name} {Profiledata.last_name}
//       </h1>
//       <div>
//         <Button className="bg-primary hover:bg-primary/90  h-8 px-10 py-2 shadow-xs text-primary-content text-sm rounded-md font-medium transition-all ">
//           Edit
//         </Button>
//       </div>
//     </div>

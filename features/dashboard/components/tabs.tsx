import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsLinks } from "@/features/dashboard/components/tabsList-items";
import Profile from "@/features/dashboard/profile/Profile";
import Diet from "@/features/dashboard/components/Diet";
import Exercise from "@/features/dashboard/exercise/ExerciseMain";
import Progress from "@/features/dashboard/components/Progress";
import { ClientProfileRead } from "@/types/profile.types";
export function DashboardTabs({
  profileData,
}: {
  profileData: ClientProfileRead;
}) {
  return (
    <Tabs
      defaultValue="Exercise"
      className="w-full space-y-4 p-2 overflow-x-auto"
    >
      <TabsList className="inline-flex gap-3 bg-muted">
        {TabsLinks.map((link, index) => (
          <TabsTrigger
            key={index}
            value={link}
            className="bg-muted data-[state=active]:bg-primary data-[state=active]:text-primary-content"
          >
            {link}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="Profile">
        <Profile profileData={profileData} />
      </TabsContent>
      <TabsContent value="Nutrition">
        <Diet></Diet>
      </TabsContent>
      <TabsContent value="Exercise">
        <Exercise profileData={profileData}></Exercise>
      </TabsContent>
      <TabsContent value="Progress">
        <Progress></Progress>
      </TabsContent>
    </Tabs>
  );
}

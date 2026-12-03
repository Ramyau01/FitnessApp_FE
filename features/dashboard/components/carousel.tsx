"use client";
import * as React from "react";
import { TabsLinks } from "@/features/dashboard/components/tabsList-items";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import Profile from "@/features/dashboard/profile/Profile";
import Diet from "@/features/dashboard/components/Diet";
import Exercise from "@/features/dashboard/exercise/ExerciseMain";
import Progress from "@/features/dashboard/components/Progress";
import { ClientProfileRead } from "@/types/profile.types";

export function TabsCarousel({
  profileData,
}: {
  profileData: ClientProfileRead;
}) {
  const [activeTab, setActiveTab] = React.useState("Exercise");
  const tabsRef = React.useRef<Record<string, HTMLButtonElement | null>>({});

  React.useEffect(() => {
    const el = tabsRef.current[activeTab];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeTab]);

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      className="w-full min-w-0 p-2"
    >
      <TabsList asChild>
        <Carousel opts={{ align: "start" }} className="w-full min-w-0  ">
          <CarouselContent className=" px-2 md:px-6 overflow-x-auto scroll-smooth snap-x snap-mandatory shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_20px_rgba(0,0,0,0.06)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {TabsLinks.map((link, index) => (
              <CarouselItem
                key={index}
                className="w-auto shrink-0 snap-center  basis-auto flex max-h-56 items-stretch"
              >
                <TabsTrigger
                  ref={(el) => (tabsRef.current[link] = el)}
                  value={link}
                  className="whitespace-nowrap px-4 bg-muted data-[state=active]:bg-primary data-[state=active]:text-primary-content"
                >
                  {link}
                </TabsTrigger>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </TabsList>

      <TabsContent value="Profile">
        <Profile profileData={profileData} />
      </TabsContent>
      <TabsContent value="Nutrition">
        <Diet />
      </TabsContent>
      <TabsContent value="Exercise">
        <Exercise profileData={profileData} />
      </TabsContent>
      <TabsContent value="Progress">
        <Progress />
      </TabsContent>
    </Tabs>
  );
}

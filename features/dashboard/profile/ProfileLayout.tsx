"use client";
import { ClientProfileRead } from "@/types/profile.types";
import ActivityBlock from "./activity-block";
import Header from "./header-block";
import Summary from "./summary-block";
import OnboardingDataBlock from "./onboarding-data-block";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProfileCarousel from "./profilecarousel";
import HealthProfileCard from "./Health";
import LifestyleProfileCard from "./Lifestyle";
import PAR from "./PAR";
import BasicProfileCard from "./Basic";

export default function ProfileBlock({
  profileData,
}: {
  profileData: ClientProfileRead;
}) {
  console.log("ProfileBlock: data- ", profileData);
  return (
    <section className="flex min-h-svh">
      <div className="mx-auto w-full  border border-none bg-background">
        <Header profileData={profileData}></Header>
        <Summary profileData={profileData}></Summary>
        <OnboardingDataBlock profileData={profileData}></OnboardingDataBlock>

        {/* missing information */}
        <div>
          <ActivityBlock
            notes={profileData.ai_summary.missing_information}
            trainer_notes={profileData.ai_summary.trainer_notes}
          ></ActivityBlock>
        </div>
      </div>
    </section>
  );
}

import { ClientProfileRead } from "@/types/profile.types";

import AccordionCard from "./GuidanceCard";
import { WorkoutProgramLayout } from "./workout_program/WorkoutProgramCard";
import GuidanceContent from "./GuidanceContent";

const Exercisegrid = ({ profileData }: { profileData: ClientProfileRead }) => {
  return (
    <section className="flex min-h-svh">
      {/* <div className="max-w-7xl  mx-auto flex flex-col lg:flex-row gap-8 md:gap-4 "> */}
      <div className="w-full  mx-auto flex flex-col lg:flex-row gap-8 lg:gap-4 ">
        {/* plan links */}

        <div className="lg:hidden">
          <AccordionCard profileData={profileData}></AccordionCard>
        </div>
        <div className="lg:flex-1">
          <WorkoutProgramLayout></WorkoutProgramLayout>
        </div>
        <div className="hidden lg:block lg:max-w-2xs lg:self-start pt-4">
          {/* <GuidanceContent profileData={profileData}></GuidanceContent> */}
          <AccordionCard profileData={profileData}></AccordionCard>
        </div>

        {/* enrollment date , fee details, information about clients close to their membership end date */}
      </div>
    </section>
  );
};
export default Exercisegrid;

import { ClientProfileRead } from "@/types/profile.types";
import ProfileCarousel from "./profilecarousel";
import HealthProfileCard from "./Health";
import LifestyleProfileCard from "./Lifestyle";
import PAR from "./PAR";

const OnboardingDataBlock = ({
  profileData,
}: {
  profileData: ClientProfileRead;
}) => {
  return (
    <div>
      <div className="p-5 hidden sm:flex ">
        <ProfileCarousel
          slides={[
            <HealthProfileCard
              profileData={profileData}
              title="Health Details"
              key={1}
            />,
            <LifestyleProfileCard
              profileData={profileData}
              title="Lifestyle Details"
              key={2}
            />,
            <PAR
              profileData={profileData}
              title="PAR-Q Clearance Card"
              key={3}
            />,
          ]}
        />
      </div>
      <div className="grid grid-cols-1 sm:hidden ">
        <div className="py-5 md:p-5 ">
          <HealthProfileCard profileData={profileData} title="Health Details" />
        </div>
        <div className="md:p-5 ">
          <LifestyleProfileCard
            profileData={profileData}
            title="Lifestyle Details"
          />
        </div>
        <div className="py-5 md:p-5 ">
          <PAR profileData={profileData} title="PAR-Q Clearance Card" />
        </div>
      </div>
    </div>
  );
};
export default OnboardingDataBlock;

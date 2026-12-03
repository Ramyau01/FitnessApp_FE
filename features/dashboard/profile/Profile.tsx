import { ClientProfileRead } from "@/types/profile.types";
import ProfileBlock from "./ProfileLayout";

const Profile = ({ profileData }: { profileData: ClientProfileRead }) => {
  return (
    <div className="w-full md:h-screen overflow-y-scroll scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <ProfileBlock profileData={profileData} />
    </div>
  );
};
export default Profile;

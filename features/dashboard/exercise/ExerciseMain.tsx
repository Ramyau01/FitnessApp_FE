import { ClientProfileRead } from "@/types/profile.types";
import Exercisegrid from "./Exercisegrid";

const Exercise = ({ profileData }: { profileData: ClientProfileRead }) => {
  return (
    <div className="w-full md:h-screen overflow-y-scroll scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <Exercisegrid profileData={profileData}></Exercisegrid>
    </div>
  );
};
export default Exercise;

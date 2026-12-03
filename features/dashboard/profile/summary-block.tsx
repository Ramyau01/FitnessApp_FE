import { ClientProfileRead } from "@/types/profile.types";
const Summary = ({ profileData }: { profileData: ClientProfileRead }) => {
  return (
    <div className="p-5">
      <p className="text-sm/relaxed text-foreground/80">
        {profileData.ai_summary.overall_summary}
      </p>
    </div>
  );
};
export default Summary;

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ClientProfileRead } from "@/types/profile.types";
const GuidanceContent = ({
  profileData,
}: {
  profileData: ClientProfileRead;
}) => {
  return (
    <Card className="border-none bg-base py-0 pt-2 md:max-h-[60vh] overflow-y-auto ">
      <CardHeader>
        <span className="text-sm sm:text-base font-medium ">
          Recommendations
        </span>
      </CardHeader>
      <CardContent className="">
        <div className="flex flex-col divide-y divide-border divide-accent/5">
          {profileData.ai_summary.exercise_considerations.map((item, index) => {
            return (
              <div
                key={index}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs sm:text-sm font-bold">
                    {item.title}
                  </span>
                  <p className="text-xs sm:text-sm  leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
export default GuidanceContent;

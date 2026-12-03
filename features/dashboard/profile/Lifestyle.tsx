import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClientProfileRead } from "@/types/profile.types";
import Image from "next/image";
import {
  Heart,
  Cigarette,
  Wine,
  Moon,
  BedDouble,
  Brain,
  Dumbbell,
} from "lucide-react";

const LifestyleProfileCard = ({
  profileData,
  title,
}: {
  profileData: ClientProfileRead;
  title: string;
}) => {
  const lifestyleItems = [
    {
      Icon: Cigarette,
      label: "Tobacco / Alcohol",
      value: profileData.onboarding_answers.tobaccoAlcohol,
    },
    {
      Icon: Moon,
      label: "Sleep hours",
      value: profileData.onboarding_answers.sleepHours,
    },
    {
      Icon: BedDouble,
      label: "Sleep quality",
      value: profileData.onboarding_answers.sleepQuality,
    },
    {
      Icon: Brain,
      label: "Stress level",
      value: profileData.onboarding_answers.stressLevel,
    },
    {
      Icon: Dumbbell,
      label: "Last exercise",
      value: profileData.onboarding_answers.lastExercise,
    },
  ];

  return (
    <div className="min-w-full  md:px-2 h-full">
      <Card className="h-full w-full rounded-none border-none bg-white ">
        <CardContent className="px-6 pb-6">
          {/* Header */}
          <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
            <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary  flex items-center justify-center">
              <Heart className="size-3.5 sm:size-4" />
            </div>
            <span className="text-sm sm:text-base font-medium">{title}</span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {lifestyleItems.map(({ Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 p-2 sm:p-2.5 rounded-md bg-muted"
              >
                <div className="size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 bg-accent-content text-accent">
                  <Icon className="size-3.5 sm:size-4 " />
                </div>
                <span className="text-xs sm:text-sm flex-1">{label}</span>
                <span className="text-[11px] sm:text-xs font-medium px-2 py-0.5 rounded-full bg-white text-base-content">
                  {value ? value : "Not specified"}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default LifestyleProfileCard;

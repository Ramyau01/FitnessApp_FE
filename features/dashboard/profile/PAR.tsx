import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClientProfileRead } from "@/types/profile.types";
import {
  Heart,
  Wind,
  Rotate3d,
  SquareActivityIcon,
  Bone,
  Stethoscope,
  ClipboardCheck,
  CircleCheck,
  AlertTriangle,
} from "lucide-react";
const PAR = ({
  profileData,
  title,
}: {
  profileData: ClientProfileRead;
  title: string;
}) => {
  const parqItems = [
    {
      label: "Heart condition",
      value: profileData.onboarding_answers.hasHeartCondition,
      Icon: Heart,
      bg: "bg-accent-content",
      color: "text-accent",
    },
    {
      label: "Chest pain",
      value: profileData.onboarding_answers.hasChestPain,
      Icon: Wind,
      bg: "bg-accent-content",
      color: "text-accent",
    },
    {
      label: "Dizziness",
      value: profileData.onboarding_answers.hasDizziness,
      Icon: Rotate3d,
      bg: "bg-accent-content",
      color: "text-accent",
    },
    {
      label: "Chronic condition",
      value: profileData.onboarding_answers.hasChronicCondition,
      Icon: SquareActivityIcon,
      bg: "bg-accent-content",
      color: "text-accent",
    },
    {
      label: "Bone / joint issue",
      value: profileData.onboarding_answers.hasBoneJointIssue,
      Icon: Bone,
      bg: "bg-accent-content",
      color: "text-accent",
    },
    {
      label: "Medical supervision",
      value: profileData.onboarding_answers.needsMedicalSupervision,
      Icon: Stethoscope,
      bg: "bg-accent-content",
      color: "text-accent",
    },
  ];
  const isCleared = parqItems.every(
    (item) => item.value === false || item.value === null
  );
  return (
    <div className="min-w-full md:px-2 h-full">
      <Card className="h-full w-full rounded-none border-none bg-white ">
        <CardContent className="px-6 pb-6">
          {/* Header */}
          <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
            <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary flex items-center justify-center">
              <ClipboardCheck className="size-3.5 sm:size-4" />
            </div>
            <span className="text-sm sm:text-base font-medium">{title}</span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {parqItems.map(({ label, value, Icon, bg, color }) => {
              const isYes = value === true;
              return (
                <div
                  key={label}
                  className="flex items-center gap-2.5 p-2 sm:p-2.5 rounded-md bg-muted"
                >
                  <div
                    className={`size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 ${bg} ${color}`}
                  >
                    <Icon className="size-3.5 sm:size-4" />
                  </div>
                  <span className="text-xs sm:text-sm flex-1">{label}</span>
                  <span
                    className={`text-[11px] sm:text-xs font-medium px-2 py-0.5 rounded-full ${
                      isYes
                        ? "bg-red-100 text-red-700"
                        : "bg-white text-green-700"
                    }`}
                  >
                    {isYes ? "Yes" : "No"}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Clearance banner */}
          <div
            className={`flex items-center gap-2 mt-3 sm:mt-4 p-2.5 rounded-md ${
              isCleared ? "bg-green-50" : "bg-red-50"
            }`}
          >
            {isCleared ? (
              <CircleCheck className="size-4 text-green-700 shrink-0" />
            ) : (
              <AlertTriangle className="size-4 text-red-700 shrink-0" />
            )}
            <span
              className={`text-xs sm:text-sm font-medium ${
                isCleared ? "text-green-700" : "text-red-700"
              }`}
            >
              {isCleared
                ? "Client is cleared for independent exercise"
                : "Medical supervision may be required"}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default PAR;

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClientProfileRead } from "@/types/profile.types";
import {
  ClipboardPlus,
  RefreshCw,
  Bandage,
  Scissors,
  Dna,
  Stethoscope,
  HeartPulse,
} from "lucide-react";
const medicalItems = [
  {
    label: "Medical conditions",
    value: "Diabetes",
    Icon: ClipboardPlus,
    bg: "bg-red-50",
    color: "text-red-700",
  },
  {
    label: "Recent recovery",
    value: "Vertigo",
    Icon: RefreshCw,
    bg: "bg-amber-50",
    color: "text-amber-700",
  },
  {
    label: "Injuries",
    value: "Vertigo-related",
    Icon: Bandage,
    bg: "bg-amber-50",
    color: "text-amber-700",
  },
  {
    label: "Surgeries",
    value: "Caesarean section",
    Icon: Scissors,
    bg: "bg-purple-50",
    color: "text-purple-700",
  },
  {
    label: "Family history",
    value: "Diabetes",
    Icon: Dna,
    bg: "bg-teal-50",
    color: "text-teal-700",
  },
  {
    label: "Last check-up",
    value: "1 year ago · borderline LDL",
    Icon: Stethoscope,
    bg: "bg-blue-50",
    color: "text-blue-700",
  },
];

const HealthProfileCard = ({
  profileData,
  title,
}: {
  profileData: ClientProfileRead;
  title: string;
}) => {
  const healthItems = [
    {
      label: "Medical conditions",
      value: profileData.onboarding_answers.medicalConditions?.detail,
      Icon: ClipboardPlus,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
    {
      label: "Family History",
      value: profileData.onboarding_answers.familyHistory?.detail,
      Icon: Dna,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
    {
      label: "Recent Recovery",
      value: profileData.onboarding_answers.recentRecovery?.detail,
      Icon: RefreshCw,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
    {
      label: "Injuries",
      value: profileData.onboarding_answers.injuries?.detail,
      Icon: Bandage,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
    {
      label: "Surgeries",
      value: profileData.onboarding_answers.surgeries?.detail,
      Icon: Scissors,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
    {
      label: "Last Checkup",
      value: profileData.onboarding_answers.lastCheckup?.detail,
      Icon: Stethoscope,
      // bg: "bg-accent-content",
      // color: "text-accent",
    },
  ];
  return (
    <div className="min-w-full md:px-2 h-full">
      <Card className="h-full w-full rounded-none border-none bg-white ">
        <CardContent className="px-6 pb-6">
          {/* Header */}
          <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
            <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary flex items-center justify-center">
              <HeartPulse className="size-3.5 sm:size-4" />
            </div>
            <span className="text-sm sm:text-base font-medium">{title}</span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {healthItems.map(({ label, value, Icon }) => {
              return (
                <div
                  key={label}
                  className="flex items-center gap-2.5 p-2 sm:p-2.5 rounded-md bg-muted"
                >
                  <div className="size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 bg-accent-content text-accent ">
                    <Icon className="size-3.5 sm:size-4" />
                  </div>
                  <span className="text-xs sm:text-sm flex-1">{label}</span>
                  <span className="text-[11px] sm:text-xs font-medium px-2 py-0.5 rounded-full bg-white text-base-content">
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
      {/* 
      <Card className="h-full w-full rounded-none border-none bg-white">
        <CardContent>
          <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
            <div className="size-8 sm:size-9 bg-red-50 text-red-700 flex items-center justify-center">
              <HeartPulse className="size-3.5 sm:size-4 " />
            </div>
            <span className="text-sm sm:text-base font-medium">{title}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <ClipboardPlus className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Medical conditions
                </p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.medicalConditions?.detail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <Dna className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Family History</p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.familyHistory?.detail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <RefreshCw className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Recent Recovery</p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.recentRecovery?.detail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <Bandage className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Injuries</p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.injuries?.detail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <Scissors className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Surgeries</p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.surgeries?.detail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="size-8 sm:size-9 rounded-md flex items-center justify-center shrink-0 ">
                <Stethoscope className="size-3.5 sm:size-4 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last Checkup</p>
                <p className="text-sm font-medium">
                  {profileData.onboarding_answers.lastCheckup?.detail}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
};
export default HealthProfileCard;

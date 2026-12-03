import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ClientProfileRead } from "@/types/profile.types";
import Image from "next/image";

const BasicProfileCard = ({
  profileData,
  title,
}: {
  profileData: ClientProfileRead;
  title: string;
}) => {
  return (
    <div className="min-w-full px-2 h-72">
      <Card className="border-none bg-accent/5 gap-2 h-full">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3 rounded-xl md:p-2 mt-6 md:bg-accent/25">
          {[
            {
              label: "Age",
              value: profileData.onboarding_answers.age,
              unit: "yrs",
            },
            {
              label: "Height",
              value: profileData.onboarding_answers.height,
              unit: "cm",
            },
            {
              label: "Weight",
              value: profileData.onboarding_answers.weight,
              unit: "kg",
            },
            {
              label: "Gender",
              value: profileData.onboarding_answers.gender,
              unit: "",
            },
          ].map(({ label, value, unit }) => (
            <div
              key={label}
              className="bg-accent/25 md:bg-muted p-1 md:p-3 text-center shadow-sm rounded-sm"
            >
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p className="text-sm md:text-lg font-medium">
                {value}
                <span className="text-xs text-muted-foreground"> {unit}</span>
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
export default BasicProfileCard;

// <Card className="border-none bg-accent/5 h-full gap-2 ">
//   <CardHeader>
//     <CardTitle className="text-md font-bold">{title}</CardTitle>
//   </CardHeader>

//   <CardContent>
//     <div className="flex flex-row gap-4 mb-2">
//       <div className="flex flex-col">
//         <p className="font-light text-md">
//           age:
//           {profileData.onboarding_answers.age}
//         </p>
//         <p className="font-light text-md">
//           Height:
//           {profileData.onboarding_answers.height}
//         </p>
//         <p className="font-light text-md">
//           Weight:
//           {profileData.onboarding_answers.weight}
//         </p>
//         <p className="font-light text-md">
//           Gender: {profileData.onboarding_answers.gender}
//         </p>
//         <p className="font-light text-md">
//           Email:
//           {profileData.email}
//         </p>
//         <p className="font-light text-md">
//           Phone Number:
//           {profileData.phone_number}
//         </p>
//         <p className="font-light text-md">
//           Goal:
//           {profileData.onboarding_answers.goals}
//         </p>
//         <p className="font-light text-md">
//           Fitness Level:
//           {profileData.onboarding_answers.fitnessLevel}
//         </p>
//       </div>
//     </div>
//   </CardContent>
// </Card>;

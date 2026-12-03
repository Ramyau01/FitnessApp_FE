import { BriefItem } from "@/types/profile.types";
import {
  Dumbbell,
  Salad,
  Moon,
  Activity,
  Droplet,
  NotebookIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
const iconStyles = {
  exercise: { bg: "bg-amber-50", color: "text-amber-700", Icon: Dumbbell },
  nutrition: { bg: "bg-teal-50", color: "text-teal-700", Icon: Salad },
  sleep: { bg: "bg-blue-50", color: "text-blue-700", Icon: Moon },
  symptom: { bg: "bg-red-50", color: "text-red-700", Icon: Activity },
  medical: { bg: "bg-purple-50", color: "text-purple-700", Icon: Droplet },
};
export default function ActivityBlock({
  notes,
  trainer_notes,
}: {
  notes: BriefItem[];
  trainer_notes: BriefItem[];
}) {
  return (
    <div className="flex flex-col">
      <Card className="h-full w-full rounded-none border-none bg-white ">
        <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
          <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary  flex items-center justify-center">
            <NotebookIcon className="size-3.5 sm:size-4" />
          </div>
          <div className="flex items-center justify-between flex-1">
            <CardTitle className="text-sm sm:text-base font-bold">
              Things To Follow Up
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {notes.length} items
            </span>
          </div>
        </div>
        <CardContent className="pt-0">
          <div className="divide-y divide-border divide-secondary/15">
            {notes.map((item, index) => {
              const { Icon } = iconStyles.exercise;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 bg-accent-content text-accent">
                    <Icon className="size-3.5 sm:size-4 " />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-medium">
                      {item.title}
                    </p>
                    <p className="text-xs md:text-sm leading-relaxed mt-0.5">
                      {item.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
      <Card className="h-full w-full rounded-none border-none bg-white ">
        <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
          <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary  flex items-center justify-center">
            <NotebookIcon className="size-3.5 sm:size-4" />
          </div>
          <div className="flex items-center justify-between flex-1">
            <CardTitle className="text-sm sm:text-base font-bold">
              AI Generated Trainer Notes
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {trainer_notes.length} items
            </span>
          </div>
        </div>
        <CardContent className="pt-0">
          <div className="divide-y divide-border divide-secondary/15">
            {trainer_notes.map((item, index) => {
              const { Icon } = iconStyles.exercise;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 bg-accent-content text-accent">
                    <Icon className="size-3.5 sm:size-4 " />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-medium">
                      {item.title}
                    </p>
                    <p className="text-xs md:text-sm leading-relaxed mt-0.5">
                      {item.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

{
  /* <Card className="h-full w-full rounded-none border-none bg-white ">
  <CardContent className="px-6 pb-6"> */
}
{
  /* Header */
}
{
  /* <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
      <div className="size-8 sm:size-9 rounded-md bg-primary-content text-primary  flex items-center justify-center">
        <Heart className="size-3.5 sm:size-4" />
      </div>
      <span className="text-sm sm:text-base font-medium">{title}</span>
    </div> */
}

{
  /* Grid */
}
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
//       {lifestyleItems.map(({ Icon, label, value }) => (
//         <div
//           key={label}
//           className="flex items-center gap-2.5 p-2 sm:p-2.5 rounded-md bg-muted"
//         >
//           <div className="size-6 md:size-8 rounded-md flex items-center justify-center shrink-0 bg-accent-content text-accent">
//             <Icon className="size-3.5 sm:size-4 " />
//           </div>
//           <span className="text-xs sm:text-sm flex-1">{label}</span>
//           <span className="text-[11px] sm:text-xs font-medium px-2 py-0.5 rounded-full bg-white text-base-content">
//             {value ? value : "Not specified"}
//           </span>
//         </div>
//       ))}
//     </div>
//   </CardContent>
// </Card>

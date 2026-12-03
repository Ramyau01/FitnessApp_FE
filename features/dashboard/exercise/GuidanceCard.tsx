import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import GuidanceContent from "./GuidanceContent";
import { ClientProfileRead } from "@/types/profile.types";

const AccordionCard = ({ profileData }: { profileData: ClientProfileRead }) => (
  <Collapsible className="h-fit self-start max-w-lg w-3xs rounded-lg border-slate-200 bg-card shadow-sm">
    <CollapsibleTrigger className="flex w-full items-center justify-between p-4 text-left hover:bg-muted/50">
      <span className="text-sm sm:text-base font-bold">Guidance</span>
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </CollapsibleTrigger>
    <CollapsibleContent className="border-t  text-base-content text-sm bg-base">
      <GuidanceContent profileData={profileData}></GuidanceContent>
      {/* <Card className="border-none bg-base py-0 pt-2">
        <CardContent className="">
          <div className="flex flex-col divide-y divide-border divide-accent/5">
            {profileData.ai_summary.exercise_considerations.map(
              (item, index) => {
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
              }
            )}
          </div>
        </CardContent>
      </Card> */}
    </CollapsibleContent>
  </Collapsible>
);

export default AccordionCard;

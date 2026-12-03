import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";

const ProgressSummaryCard = () => {
  return (
    <div>
      <HoverCard openDelay={100} closeDelay={200}>
        <HoverCardTrigger asChild>
          <Button variant="link">Hover Here</Button>
        </HoverCardTrigger>
        <HoverCardContent side="bottom" align="start" className=" bg-accent">
          Display short summary of client progress
        </HoverCardContent>
      </HoverCard>
    </div>
  );
};
export default ProgressSummaryCard;

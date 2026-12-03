import { Dumbbell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function EmptyPlanCard() {
  return (
    <Card className="h-full gap-2 border-dashed bg-white py-0 sm:gap-3">
      <CardHeader className="px-4 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold leading-snug sm:text-lg">
              No plans yet!
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Build the Workout Plan below
            </p>
          </div>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:size-9">
            <Dumbbell className="size-3.5 sm:size-4" />
          </span>
        </div>
      </CardHeader>
    </Card>
  );
}

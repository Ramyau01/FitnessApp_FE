import { Card, CardHeader, CardTitle } from "@/components/ui/card";

import type { WorkoutPlanResponse } from "@/types/workoutProgram";
import { Dumbbell } from "lucide-react";

type CarouselClickableCardProps = {
  setSelectedPlanId: (id: string) => void;
  isSelected: boolean;
  plan: WorkoutPlanResponse;
};
const CarouselClickableCard = ({
  setSelectedPlanId,
  isSelected,
  plan,
}: CarouselClickableCardProps) => {
  return (
    <button
      type="button"
      onClick={() => setSelectedPlanId(plan.id)}
      className="w-full text-left focus-visible:outline-none "
      aria-pressed={isSelected}
    >
      <Card
        className={`h-full cursor-pointer gap-2 py-0 transition bg-white border border-slate-200 hover:border-primary/60 hover:shadow-md sm:gap-3 ${
          isSelected ? "border-primary ring-2 ring-primary/20" : ""
        }`}
      >
        <CardHeader className="px-4 pt-4 sm:px-5 sm:pt-5">
          <div className="flex items-start justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <CardTitle className="text-base leading-snug sm:text-lg">
                {plan.name}
              </CardTitle>
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                  plan.status === "published"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {plan.status === "published" ? "Published" : "Unpublished"}
              </span>
              {plan.description && (
                <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
                  {plan.description}
                </p>
              )}
            </div>

            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:size-9">
              <Dumbbell className="size-3.5 sm:size-4" />
            </span>
          </div>
        </CardHeader>
      </Card>
    </button>
  );
};
export default CarouselClickableCard;

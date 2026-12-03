import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlanCardSkeleton } from "./PlanCardSkeleton";
import { EmptyPlanCard } from "./EmptyPlanCard";

export function EmptyCarouselSkeleton({
  onCreatePlan,
  count = 3,
}: {
  /** If provided, the first slot becomes the "create plan" call to action */
  onCreatePlan?: () => void;
  count?: number;
}) {
  return (
    <Carousel
      // same wrapper classes as the real carousel
      className="w-full px-10 sm:px-12 "
      // nothing to scroll or drag in a placeholder
      opts={{ align: "start", watchDrag: false }}
    >
      <CarouselContent>
        {Array.from({ length: count }).map((_, index) => {
          const isCta = index === 0 && onCreatePlan;
          return (
            <CarouselItem
              key={index}
              className="basis-[88%] sm:basis-1/2 lg:basis-1/3 "
              aria-hidden={isCta ? undefined : true}
            >
              {isCta ? <EmptyPlanCard /> : <PlanCardSkeleton />}
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <CarouselPrevious className="left-0" disabled aria-hidden tabIndex={-1} />
      <CarouselNext className="right-0" disabled aria-hidden tabIndex={-1} />
    </Carousel>
  );
}

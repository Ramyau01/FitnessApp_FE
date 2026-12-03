import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
export function PlanCardSkeleton() {
  return (
    <div className="w-full" aria-hidden="true">
      <Card className="h-full gap-2 py-0 sm:gap-3">
        <CardHeader className="px-4 pt-4 sm:px-5 sm:pt-5">
          <div className="flex items-start justify-between gap-2 sm:gap-3">
            <div className="min-w-0 flex-1">
              <Skeleton className="h-5 w-2/3 sm:h-6 bg-muted" />
              <div className="mt-1.5 space-y-1.5 sm:mt-2 sm:space-y-2">
                <Skeleton className="h-3 w-full sm:h-4" />
                <Skeleton className="h-3 w-4/5 sm:h-4" />
              </div>
            </div>
            <Skeleton className="size-8 shrink-0 rounded-lg sm:size-9" />
          </div>
        </CardHeader>

        <CardContent className="flex gap-1.5 px-4 pb-4 sm:gap-2 sm:px-5 sm:pb-5">
          <Skeleton className="h-5 w-20 rounded-full" />
        </CardContent>
      </Card>
    </div>
  );
}

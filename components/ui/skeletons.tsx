import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function ClientsTableSkeleton() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 my-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div className="flex gap-4" key={index}>
          <Skeleton className="h-4 flex-1 bg-accent/10" />
          <Skeleton className="h-4 w-24 bg-accent/10" />
          <Skeleton className="h-4 w-20 bg-accent/10" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="flex flex-col w-full gap-7">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-full" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="w-full ">
            <CardContent>
              <Skeleton className="aspect-video w-full" />
            </CardContent>
            <CardHeader>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}

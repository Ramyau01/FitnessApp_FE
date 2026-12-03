import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Exercise } from "@/types/workoutProgram";
import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type SectionKey = "warmup" | "mainWorkout" | "stretch";

const builderHref = (section: SectionKey, planId?: string) => {
  const params = new URLSearchParams({ section });
  if (planId) params.set("plan", planId);
  // return `/workout-builder?${params.toString()}`;
  return `http://localhost:3000/dashboard/trainer/ca9d9cef-0603-4627-a83c-7d18fab3f179/clients/f3669aea-dfed-4277-9ec6-2664c2839518/program?new=true`;
};

function ExerciseSection({
  title,
  exercises,
}: // addHref,
{
  title: string;
  exercises: Exercise[];
  // addHref: string;
}) {
  const router = useRouter();
  function handleCreateNewPlan() {
    //localhost:3000/dashboard/trainer/ca9d9cef-0603-4627-a83c-7d18fab3f179/clients/f3669aea-dfed-4277-9ec6-2664c2839518
    // http: router.push(
    //   `/dashboard/trainer/${trainerId}/clients/${clientId}/program?new=true`
    // );
    // router.push(
    //   `/dashboard/trainer/ca9d9cef-0603-4627-a83c-7d18fab3f179/clients/f3669aea-dfed-4277-9ec6-2664c2839518/program?new=true`
    // );
  }
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>

      {exercises.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-6 text-center">
          <p className="text-sm text-muted-foreground">
            No {title.toLowerCase()} exercises yet.
          </p>
          {/* <Link
            href={addHref}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Plus aria-hidden="true" /> Add to {title.toLowerCase()}
          </Link> */}

          {/* if no plan created then create plan button else if draft exist display draft else if plan saved display plan */}
          {/* <Button
            className="text-xs sm:text-base "
            onClick={handleCreateNewPlan}
          >
            Create New Plan
          </Button> */}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exercises.map((exercise) => (
            <Card key={exercise.name} className="gap-2 py-0">
              <CardHeader className="px-4 pt-4">
                <CardTitle className="text-sm">{exercise.name}</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 text-sm text-muted-foreground">
                {exercise.detail}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
export default ExerciseSection;

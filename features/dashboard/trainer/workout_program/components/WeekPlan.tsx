import ExerciseSection from "@/features/dashboard/trainer/workout_program/components/ExerciseSection";
import Section from "@/features/dashboard/trainer/workout_program/components/Section";
import { Plan } from "@/types/workoutProgram";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { WorkoutDraftResponse } from "@/types/workoutDraft";

const WeekPlan = ({
  selectedPlan,
  onDeletePlan,
  section_drafts,
}: {
  selectedPlan: Plan;
  onDeletePlan: (planId: string) => void;
  section_drafts: WorkoutDraftResponse[];
}) => {
  //when no plans are available, display the skeleton of the plan, containing warmup add, main woekout add
  // should be able to delete the workout plan without delet
  console.log("selected plan", selectedPlan.description);
  return (
    <section className="rounded-xl border bg-muted/20 p-4 sm:p-6">
      <div className="flex mb-6 justify-between">
        <div>
          <h2 className="text-xl font-semibold">{selectedPlan.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {selectedPlan.description}
          </p>
        </div>
        <div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => onDeletePlan(selectedPlan.id)}
            aria-label={`Remove ${selectedPlan.name}`}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        <Section title="Warmup" exercises={selectedPlan.warmup}></Section>
        {/* <ExerciseSection title="Warmup" exercises={selectedPlan.warmup} />
        <ExerciseSection
          title="Conditioning"
          exercises={selectedPlan.conditioning}
        />
        <ExerciseSection title="Strength" exercises={selectedPlan.strength} />
        <ExerciseSection title="Stretch" exercises={selectedPlan.stretch} /> */}
      </div>
    </section>
  );
};
export default WeekPlan;

{
  /* <div className="flex flex-col gap-2  bg-accent/10 p-2 md:p-4 md:border-0 rounded-xl">
  <div className="flex justify-between">
    <p className="text-sm sm:text-base font-extrabold ">Warmup</p> */
}
{
  /* Open New Workout Builder */
}
{
  /* <Button
      className="text-xs sm:text-base "
      onClick={() => handleCreateNewPlan("warmup")}
    >
      <span>
        <Plus className="text-primary-content"></Plus>
      </span>
      <span className="text-primary-content">Add Warmup Exercises</span>
    </Button>
  </div> */
}
{
  /* Display the list of workout drafts and workout plans */
}
{
  /* <PlanSection
    title="Workout Plans"
    count={drafts.length}
    emptyMessage="No workout plans yet. Create one to get started."
  >
    {drafts.map(({ id, title, updatedAt }) => (
      <PlanCard
        key={id}
        variant="draft"
        href={`${base}?draftId=${id}`}
        title={title}
        updatedAt={updatedAt}
        onDelete={() => handleDeleteDraft(id)}
      />
    ))}
  </PlanSection>
  <PlanSection
    title="Drafts"
    count={drafts.length}
    emptyMessage="No drafts. Unfinished plans will show up here."
  >
    {drafts.map(({ id, title, updatedAt }) => (
      <PlanCard
        key={id}
        variant="draft"
        href={`${base}?draftId=${id}`}
        title={title}
        updatedAt={updatedAt}
        onDelete={() => handleDeleteDraft(id)}
      />
    ))}
  </PlanSection>
</div>; */
}

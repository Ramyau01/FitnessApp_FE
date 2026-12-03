import { SectionKey, SECTIONS } from "@/types/workoutProgram";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { PlanCard } from "../PlanCard";
import { WorkoutDraftResponse } from "@/types/workoutDraft";
export function EmptyWeekPlan({
  section_drafts,
  // onDeletePlan,
  onOpenBuilder,
  onDeleteDraft,
  base,
}: {
  onOpenBuilder: (section: SectionKey) => void;
  section_drafts: WorkoutDraftResponse[];
  // onDeletePlan: (planId: string) => void;
  onDeleteDraft: (id: string) => Promise<void>;
  base: string;
}) {
  return (
    <section className="rounded-xl border bg-muted/20 p-4 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Build this week's plan</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Start with any section. You'll be taken to the workout builder.
        </p>
      </div>

      <div className="space-y-6 ">
        {SECTIONS.map(({ key, title, cta }) => (
          <div
            key={key}
            className="  bg-accent/10 p-2 md:p-4 md:border-0 rounded-xl "
          >
            <div className="flex flex-row justify-between">
              <h3 className="mb-2 text-sm font-semibold sm:text-base">
                {title}
              </h3>
              <Button
                className="text-xs sm:text-base "
                onClick={() => onOpenBuilder(key)}
              >
                <span>
                  <Plus className="text-primary-content"></Plus>
                </span>
                <span className="text-primary-content">{cta}</span>
              </Button>
            </div>

            {/* <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed bg-white p-4 sm:flex-row sm:justify-between"> */}
            <PlanSection
              title="Drafts"
              count={section_drafts.length}
              emptyMessage="No drafts. Unfinished plans will show up here."
            >
              {section_drafts.map(({ id, title, updatedAt }) => (
                <PlanCard
                  key={id}
                  variant="draft"
                  href={`${base}?draftId=${id}`}
                  title={title}
                  updatedAt={updatedAt}
                  onDelete={() => onDeleteDraft(id)}
                />
              ))}
            </PlanSection>
          </div>
          // </div>
        ))}
      </div>
    </section>
  );
}

function PlanSection({
  title,
  count,
  emptyMessage,
  children,
}: {
  title: string;
  count: number;
  emptyMessage: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-2 sm:gap-3">
      <div className="flex items-center gap-2">
        <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground sm:text-sm">
          {title}
        </h3>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary sm:text-xs">
          {count}
        </span>
      </div>

      {count === 0 ? (
        <p className="rounded-xl bg-white/60 p-4 text-center text-xs text-muted-foreground sm:text-sm">
          {emptyMessage}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {children}
        </div>
      )}
    </section>
  );
}

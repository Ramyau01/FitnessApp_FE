"use client";
import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MAX_WEEKS, WorkoutWeekResponse } from "@/types/workoutProgram";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddAlertDialog } from "@/features/dashboard/exercise/workout_program/AddAlertDialog";
import { DeleteAlertDialog } from "@/features/dashboard/exercise/workout_program/DeleteAlertDialog";

type ScrollableTabsType = {
  weeks: WorkoutWeekResponse[];
  onAddWeek: (duplicatePreviousWeek: boolean) => Promise<void>;
  onDeleteWeek: (weekId: string) => Promise<void>;
  isWeekMutationPending: boolean;
};
export const ScrollableLayout = ({
  weeks,
  onAddWeek,
  onDeleteWeek,
  isWeekMutationPending,
}: ScrollableTabsType) => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [duplicatePreviousWeek, setDuplicatePreviousWeek] = useState(false);
  const [pendingDeleteWeek, setPendingDeleteWeek] =
    useState<WorkoutWeekResponse | null>(null);
  const [mutationError, setMutationError] = useState<string | null>(null);

  //   Only 6 weeks can be added, disable add button if user tries to create more than 6
  const atLimit = weeks.length >= MAX_WEEKS;
  // current week is the last week in the array, check if it has a published plan
  const lastWeek = weeks[weeks.length - 1];

  const hasPublishedPlan =
    lastWeek?.plans.some((plan) => plan.status === "published") ?? false;
  // Disable add week button if at limit is more than 6 or if the last week does not have a published plan or if a week mutation is pending
  const disableAddWeek = atLimit || !hasPublishedPlan || isWeekMutationPending;

  // Disable delete week button if there is only one week or if a week mutation is pending
  const disableDeleteWeek = weeks.length <= 1 || isWeekMutationPending;

  function addWeek() {
    if (disableAddWeek) return;
    setMutationError(null);
    setDuplicatePreviousWeek(false);
    setIsAddDialogOpen(true);
  }

  function deleteWeek(weekId: string) {
    if (disableDeleteWeek) return;
    const week = weeks.find((week) => week.id === weekId);
    if (!week) {
      setMutationError("Week not found");
      return;
    }
    setMutationError(null);
    setPendingDeleteWeek(week);
  }
  async function confirmAddWeek() {
    if (disableAddWeek) return;
    setMutationError(null);
    try {
      await onAddWeek(duplicatePreviousWeek);
      setIsAddDialogOpen(false);
    } catch (error) {
      setMutationError(
        error instanceof Error
          ? error.message
          : "Failed to add week. Please try again."
      );
    }
  }

  async function confirmDeleteWeek() {
    if (disableDeleteWeek || !pendingDeleteWeek) return;
    setMutationError(null);
    try {
      await onDeleteWeek(pendingDeleteWeek.id);
      setPendingDeleteWeek(null);
    } catch (error) {
      setMutationError(
        error instanceof Error
          ? error.message
          : "Unable to delete workout week."
      );
    }
  }
  return (
    <>
      <ScrollArea className="w-full whitespace-nowrap rounded-md ">
        <TabsListLayout
          weeks={weeks}
          addWeek={addWeek}
          deleteWeek={deleteWeek}
          disableAddButton={disableAddWeek}
          disableDeleteButton={disableDeleteWeek}
        ></TabsListLayout>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      {/* Add Week Dialog */}
      <AddAlertDialog
        isAddDialogOpen={isAddDialogOpen}
        setIsAddDialogOpen={setIsAddDialogOpen}
        duplicatePreviousWeek={duplicatePreviousWeek}
        setDuplicatePreviousWeek={setDuplicatePreviousWeek}
        onAddWeek={onAddWeek}
        isWeekMutationPending={isWeekMutationPending}
        mutationError={mutationError}
        disableAddWeek={disableAddWeek}
        confirmAddWeek={confirmAddWeek}
      ></AddAlertDialog>
      {/* Delete Week Dialog */}
      <DeleteAlertDialog
        pendingDeleteWeek={pendingDeleteWeek}
        setPendingDeleteWeek={setPendingDeleteWeek}
        disableDeleteWeek={disableDeleteWeek}
        confirmDeleteWeek={confirmDeleteWeek}
        isWeekMutationPending={isWeekMutationPending}
        mutationError={mutationError}
      ></DeleteAlertDialog>
    </>
  );
};
function TabsListLayout({
  weeks,
  deleteWeek,
  addWeek,
  disableAddButton,
  disableDeleteButton,
}: {
  weeks: WorkoutWeekResponse[];
  deleteWeek: (id: string) => void;
  addWeek: () => void;
  disableAddButton: boolean;
  disableDeleteButton: boolean;
}) {
  console.log("disableAddButton : ", disableAddButton);
  return (
    <div className="flex gap-2 p-2 border border-border border-gray-200">
      <TabsList className="gap-3  rounded-md  bg-background/50 border border-border">
        {weeks.map((week) => (
          <div key={week.id}>
            <TabsTrigger
              key={week.id}
              value={week.id}
              className="gap-2 px-5 bg-primary hover:bg-primary/20 data-[state=active]:bg-primary data-[state=active]:text-primary-content"
            >
              {week.label}
            </TabsTrigger>
            {weeks.length > 1 && (
              <Button
                type="button"
                disabled={disableDeleteButton}
                aria-label={`Delete ${week.label}`}
                className="rounded-sm p-0.5 hover:bg-muted-foreground/10 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={(e) => {
                  e.stopPropagation(); // don't also select the tab
                  deleteWeek(week.id);
                }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        ))}
      </TabsList>
      <Button
        type="button"
        disabled={disableAddButton}
        variant="outline"
        size="icon"
        onClick={addWeek}
        className="text-primary hover:bg-primary/20 rounded-4xl disabled:text-muted-foreground disabled:hover:bg-transparent"
        aria-label="Add week"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}

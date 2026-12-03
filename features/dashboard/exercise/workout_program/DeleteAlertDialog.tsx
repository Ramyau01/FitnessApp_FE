import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { WorkoutWeekResponse } from "@/types/workoutProgram";
type DeleteAlertDialogProps = {
  pendingDeleteWeek: WorkoutWeekResponse | null;
  setPendingDeleteWeek: (week: WorkoutWeekResponse | null) => void;
  isWeekMutationPending: boolean;
  mutationError: string | null;
  disableDeleteWeek: boolean;
  confirmDeleteWeek: () => void;
};
export const DeleteAlertDialog = ({
  pendingDeleteWeek,
  isWeekMutationPending,
  setPendingDeleteWeek,
  mutationError,
  disableDeleteWeek,
  confirmDeleteWeek,
}: DeleteAlertDialogProps) => {
  console.log("Delete dialog state:", {
    pendingDeleteWeek,
    isWeekMutationPending,
    disableDeleteWeek,
    mutationError,
  });
  return (
    <AlertDialog
      open={pendingDeleteWeek !== null}
      onOpenChange={(open) => {
        if (!open && !isWeekMutationPending) {
          setPendingDeleteWeek(null);
        }
      }}
    >
      <AlertDialogContent className="bg-white text-black dark:bg-slate-900 dark:text-white z-60">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete {pendingDeleteWeek?.label}?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This will permanently delete all workout plans, sections, drafts and
            published workouts associated with this week. This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {mutationError && (
          <p role="alert" className="text-sm text-destructive">
            {mutationError}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isWeekMutationPending}>
            Cancel
          </AlertDialogCancel>

          <Button
            type="button"
            variant="destructive"
            disabled={disableDeleteWeek}
            onClick={() => {
              console.log("Delete button clicked");
              confirmDeleteWeek();
            }}
          >
            {isWeekMutationPending ? "Deleting..." : "Delete Week"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

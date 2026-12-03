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
type AddAlertDialogProps = {
  isAddDialogOpen: boolean;
  setIsAddDialogOpen: (open: boolean) => void;
  duplicatePreviousWeek: boolean;
  setDuplicatePreviousWeek: (duplicate: boolean) => void;
  onAddWeek: (duplicatePreviousWeek: boolean) => Promise<void>;
  isWeekMutationPending: boolean;
  mutationError: string | null;
  disableAddWeek: boolean;
  confirmAddWeek: () => void;
};
export const AddAlertDialog = ({
  isAddDialogOpen,
  setIsAddDialogOpen,
  isWeekMutationPending,
  duplicatePreviousWeek,
  setDuplicatePreviousWeek,
  mutationError,
  confirmAddWeek,
  disableAddWeek,
}: AddAlertDialogProps) => {
  return (
    <AlertDialog
      open={isAddDialogOpen}
      onOpenChange={(open) => {
        if (!isWeekMutationPending) {
          setIsAddDialogOpen(open);
        }
      }}
    >
      <AlertDialogContent className="bg-white text-black dark:bg-slate-900 dark:text-white z-60">
        <AlertDialogHeader>
          <AlertDialogTitle>Add workout week</AlertDialogTitle>

          <AlertDialogDescription>
            Choose how you want to create the next workout week.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="flex flex-col gap-3 py-2">
          <label className="flex items-start gap-3 rounded-md border p-3 cursor-pointer">
            <input
              type="radio"
              name="duplicate-week"
              checked={!duplicatePreviousWeek}
              disabled={isWeekMutationPending}
              onChange={() => setDuplicatePreviousWeek(false)}
            />

            <div>
              <p className="font-medium">Start from scratch</p>

              <p className="text-sm text-muted-foreground">
                Create a week without copying previous workouts.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 rounded-md border p-3 cursor-pointer">
            <input
              type="radio"
              name="duplicate-week"
              checked={duplicatePreviousWeek}
              disabled={isWeekMutationPending}
              onChange={() => setDuplicatePreviousWeek(true)}
            />

            <div>
              <p className="font-medium">Duplicate previous week</p>

              <p className="text-sm text-muted-foreground">
                Copy all published plans from the previous week as unpublished
                plans.
              </p>
            </div>
          </label>
        </div>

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
            disabled={disableAddWeek}
            onClick={confirmAddWeek}
          >
            {isWeekMutationPending ? "Adding..." : "Add Week"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

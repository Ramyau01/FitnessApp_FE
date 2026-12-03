import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { PendingDelete, Week } from "@/types/workoutProgram";
import type { Dispatch, SetStateAction } from "react";
interface AlertOnDeleteProps {
  pendingDelete: PendingDelete | null;
  setPendingDelete: Dispatch<SetStateAction<PendingDelete | null>>;
  setWeeks: Dispatch<SetStateAction<Week[]>>;
}
const AlertOnDelete = ({
  pendingDelete,
  setPendingDelete,
  setWeeks,
}: AlertOnDeleteProps) => {
  /** Remove a plan from this week only. */

  const deletePlanInWeek = (weekId: string, planId: string) =>
    setWeeks((prev) =>
      prev.map((w) =>
        w.id === weekId
          ? { ...w, plans: w.plans.filter((p) => p.id !== planId) }
          : w
      )
    );
  /** Remove a plan from every week that has it. */
  const deletePlanEverywhere = (planId: string) =>
    setWeeks((prev) =>
      prev.map((w) => ({
        ...w,
        plans: w.plans.filter((p) => p.id !== planId),
      }))
    );

  return (
    <AlertDialog
      open={pendingDelete !== null}
      onOpenChange={(open) => !open && setPendingDelete(null)}
    >
      <AlertDialogContent className="bg-white text-black dark:bg-slate-900 dark:text-white z-60">
        <AlertDialogHeader className="z-70">
          <AlertDialogTitle className="z-70">
            Delete “{pendingDelete?.plan.name}”?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This plan also exists in {pendingDelete?.otherWeeks} other{" "}
            {pendingDelete?.otherWeeks === 1 ? "week" : "weeks"}. Delete it only
            from this week, or from all weeks?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() =>
              pendingDelete &&
              deletePlanInWeek(pendingDelete.weekId, pendingDelete.plan.id)
            }
          >
            Only this week
          </AlertDialogAction>
          <AlertDialogAction
            onClick={() =>
              pendingDelete && deletePlanEverywhere(pendingDelete.plan.id)
            }
          >
            All weeks
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export default AlertOnDelete;

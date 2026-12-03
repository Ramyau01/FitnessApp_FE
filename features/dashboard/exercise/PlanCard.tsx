import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Dumbbell, PencilLine, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Button } from "@/components/ui/button";
// Fixed locale so the server and client render the same string (no hydration mismatch).
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}
type PlanCardProps = {
  href: string;
  title: string | null;
  updatedAt: string;
  variant: "plan" | "draft";
  onDelete: () => Promise<void>;
};

export function PlanCard({
  href,
  title,
  updatedAt,
  variant,
  onDelete,
}: PlanCardProps) {
  const Icon = variant === "draft" ? PencilLine : Dumbbell;
  const displayTitle = title?.trim() || "Untitled plan";
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  async function handleConfirmDelete() {
    setIsDeleting(true);
    try {
      await onDelete();
      setOpen(false);
    } catch (error) {
      console.error("Failed to delete:", error);
      // keep the dialog open so the user can retry
    } finally {
      setIsDeleting(false);
    }
  }
  return (
    <div className="group relative rounded-xl focus-within:ring-2 focus-within:ring-teal-600 focus-within:ring-offset-2">
      <Card className="h-full gap-0 border border-slate-200 bg-white py-0 shadow-none transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-teal-300 group-hover:shadow-sm">
        <CardContent className="flex items-center justify-between gap-2 p-3">
          {/* Left: the link. after:absolute after:inset-0 makes the whole card clickable */}
          <Link
            href={href}
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-teal-50 text-teal-700">
              <Icon className="size-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {displayTitle}
              </p>
              <p className="text-[11px] text-slate-500">
                Updated {formatDate(updatedAt)}
              </p>
            </div>
          </Link>

          {/* Right: sits above the stretched link via relative z-10 */}
          <div className="relative flex shrink-0 items-center gap-1">
            {variant === "draft" && (
              <span className="mr-1 rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                Draft
              </span>
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7 text-slate-400 hover:bg-red-50 hover:text-red-600"
              aria-label={`Delete ${displayTitle}`}
              onClick={() => setOpen(true)}
            >
              <Trash2 className="size-3.5" />
            </Button>

            <ArrowUpRight className="size-3.5 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700" />
          </div>
        </CardContent>
      </Card>

      {/* Step 2: confirmation dialog (portaled, so it doesn't affect card layout) */}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {variant === "draft" ? "draft" : "workout plan"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              &ldquo;{displayTitle}&rdquo; will be permanently deleted. This
              can&rsquo;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeleting}
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={(e) => {
                e.preventDefault(); // stop the dialog auto-closing; we close it after success
                void handleConfirmDelete();
              }}
            >
              {isDeleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

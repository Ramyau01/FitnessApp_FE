"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Flame,
  Dumbbell,
  Timer,
  Accessibility,
  Check,
  X,
  Loader2,
  Send,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  SectionKey,
  WorkoutPlanResponse,
  WorkoutPlanUpdateRequest,
} from "@/types/workoutProgram";

import WorkoutSectionCard from "@/features/dashboard/exercise/workout_program/WorkoutSectionCard";
import { WorkoutSectionSummary } from "@/features/dashboard/exercise/workout_program/WorkoutSectionCard";
const SECTION_CONFIG = [
  {
    key: "warmup",
    title: "Warmup",
    icon: Flame,
    iconClass: "bg-orange-50 text-orange-600",
  },
  {
    key: "strength",
    title: "Strength Workout",
    icon: Dumbbell,
    iconClass: "bg-blue-50 text-blue-600",
  },
  {
    key: "conditioning",
    title: "Circuit & Conditioning",
    icon: Timer,
    iconClass: "bg-purple-50 text-purple-600",
  },
  {
    key: "stretch",
    title: "Stretch",
    icon: Accessibility,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
] as const;

type WeekPlanProps = {
  plan: WorkoutPlanResponse;

  sections: Partial<Record<SectionKey, WorkoutSectionSummary>>;

  onUpdatePlan: (
    planId: string,
    payload: WorkoutPlanUpdateRequest
  ) => Promise<WorkoutPlanResponse>;

  onDeletePlan: (planId: string) => Promise<void>;

  onOpenBuilder: (planId: string, sectionKey: SectionKey) => void;

  onDeleteSection: (planId: string, sectionKey: SectionKey) => void;

  onPublishPlan?: (planId: string) => void;

  canPublish?: boolean;
  isPlanMutationPending: boolean;
};

export default function WeekPlan({
  plan,
  sections,
  onUpdatePlan,
  onDeletePlan,
  onOpenBuilder,
  onDeleteSection,
  onPublishPlan,
  canPublish = false,
  isPlanMutationPending,
}: WeekPlanProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(plan.name);
  const [description, setDescription] = useState(plan.description ?? "");
  const [mutationError, setMutationError] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isPublished = plan.status === "published";

  const savedSectionCount = SECTION_CONFIG.filter(
    ({ key }) => sections[key]?.status === "saved"
  ).length;

  function startEditing() {
    setName(plan.name);
    setDescription(plan.description ?? "");
    setMutationError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setName(plan.name);
    setDescription(plan.description ?? "");
    setMutationError(null);
    setIsEditing(false);
  }

  async function savePlanDetails() {
    if (isPlanMutationPending || !name.trim()) return;

    setMutationError(null);

    try {
      await onUpdatePlan(plan.id, {
        name: name.trim(),
        description: description.trim() || null,
      });

      setIsEditing(false);
    } catch (error) {
      setMutationError(
        error instanceof Error
          ? error.message
          : "Unable to update workout plan."
      );
    }
  }
  function requestDeletePlan() {
    if (isPlanMutationPending) return;

    setDeleteError(null);
    setIsDeleteDialogOpen(true);
  }

  async function confirmDeletePlan() {
    if (isPlanMutationPending) return;

    setDeleteError(null);

    try {
      await onDeletePlan(plan.id);
      setIsDeleteDialogOpen(false);
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Unable to delete workout plan."
      );
    }
  }

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-slate-50 p-3 sm:p-6">
      {/* Plan details */}
      <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        {/* Status and actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isPublished
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {isPublished ? "Published" : "Unpublished"}
          </span>

          {!isEditing && (
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={startEditing}
                disabled={isPlanMutationPending}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Delete workout plan"
                className="text-destructive hover:bg-red-50"
                onClick={requestDeletePlan}
                disabled={isPlanMutationPending}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Plan name and description */}
        {isEditing ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor={`name-${plan.id}`}
                className="text-sm font-medium"
              >
                Plan name
              </label>

              <Input
                id={`name-${plan.id}`}
                value={name}
                maxLength={120}
                placeholder="Enter workout plan name"
                disabled={isPlanMutationPending}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={`description-${plan.id}`}
                className="text-sm font-medium"
              >
                Description
              </label>

              <Textarea
                id={`description-${plan.id}`}
                value={description}
                rows={3}
                placeholder="Describe the purpose of this workout"
                disabled={isPlanMutationPending}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {mutationError && (
              <p role="alert" className="text-sm text-destructive">
                {mutationError}
              </p>
            )}

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={cancelEditing}
                disabled={isPlanMutationPending}
              >
                <X className="size-4" />
                Cancel
              </Button>

              <Button
                type="button"
                onClick={savePlanDetails}
                disabled={isPlanMutationPending || !name.trim()}
              >
                {isPlanMutationPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Check className="size-4" />
                )}

                {isPlanMutationPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <h2 className="break-words text-xl font-bold tracking-tight sm:text-2xl">
              {plan.name}
            </h2>

            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
              {plan.description || "No description added."}
            </p>
          </div>
        )}

        {/* Publish controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              {savedSectionCount} of 4 sections saved
            </p>

            <div className="flex gap-1">
              {SECTION_CONFIG.map(({ key }) => (
                <div
                  key={key}
                  className={`h-1.5 w-8 rounded-full ${
                    sections[key]?.status === "saved"
                      ? "bg-emerald-500"
                      : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>

          <Button
            type="button"
            disabled={
              !canPublish ||
              !onPublishPlan ||
              isPublished ||
              isEditing ||
              isPlanMutationPending
            }
            onClick={() => onPublishPlan?.(plan.id)}
          >
            <Send className="size-4" />
            {isPublished ? "Published" : "Publish Plan"}
          </Button>
        </div>
      </section>

      {/* Workout sections */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base font-semibold">Workout structure</h3>

          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Build and manage each section of your workout.
          </p>
        </div>

        {SECTION_CONFIG.map((section) => (
          <WorkoutSectionCard
            key={section.key}
            title={section.title}
            icon={section.icon}
            iconClass={section.iconClass}
            section={sections[section.key]}
            disabled={isPlanMutationPending || isEditing}
            onOpen={() => onOpenBuilder(plan.id, section.key)}
            onDelete={() => onDeleteSection(plan.id, section.key)}
          />
        ))}
      </div>
      {/* Alert Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (isPlanMutationPending) return;

          setIsDeleteDialogOpen(open);

          if (!open) {
            setDeleteError(null);
          }
        }}
      >
        <AlertDialogContent className="z-60 bg-white text-black dark:bg-slate-900 dark:text-white">
          <AlertDialogHeader>
            <div className="mb-2 grid size-12 place-items-center rounded-full bg-red-50 text-red-600">
              <Trash2 className="size-6" />
            </div>

            <AlertDialogTitle>Delete workout plan?</AlertDialogTitle>

            <AlertDialogDescription asChild>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-foreground">
                    {plan.name}
                  </span>
                  ?
                </p>

                <p>
                  All associated workout sections, drafts and published workout
                  data will be permanently deleted. This action cannot be
                  undone.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>

          {deleteError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
              {deleteError}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPlanMutationPending}>
              Cancel
            </AlertDialogCancel>

            <Button
              type="button"
              variant="destructive"
              className="text-white bg-red-500 hover:bg-red-600 focus:ring-red-500"
              onClick={confirmDeletePlan}
              disabled={isPlanMutationPending}
            >
              {isPlanMutationPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}

              {isPlanMutationPending ? "Deleting..." : "Delete Plan"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

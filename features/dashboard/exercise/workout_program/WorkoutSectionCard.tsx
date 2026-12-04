"use client";

import { Plus, Pencil, Trash2, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export type WorkoutSectionSummary = {
  title: string;
  status: "draft" | "saved";
  blockCount: number;
  updatedAt?: string;
};

type WorkoutSectionCardProps = {
  title: string;
  icon: LucideIcon;
  iconClass: string;
  section?: WorkoutSectionSummary;
  disabled?: boolean;
  onOpen: () => void;
  onDelete: () => void;
};

export default function WorkoutSectionCard({
  title,
  icon: Icon,
  iconClass,
  section,
  disabled = false,
  onOpen,
  onDelete,
}: WorkoutSectionCardProps) {
  const status = section?.status ?? "empty";

  const statusConfig = {
    empty: {
      label: "Not added",
      className: "bg-slate-100 text-slate-600",
    },
    draft: {
      label: "Draft",
      className: "bg-amber-50 text-amber-700",
    },
    saved: {
      label: "Saved",
      className: "bg-emerald-50 text-emerald-700",
    },
  };

  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      {/* Section header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`grid size-10 shrink-0 place-items-center rounded-lg ${iconClass}`}
          >
            <Icon className="size-5" />
          </div>

          <div className="min-w-0">
            <h4 className="text-sm font-semibold sm:text-base">{title}</h4>

            <p className="text-xs text-muted-foreground">
              {status === "saved"
                ? "Ready to publish"
                : status === "draft"
                ? "Changes pending"
                : "Optional section"}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${statusConfig[status].className}`}
        >
          {statusConfig[status].label}
        </span>
      </div>

      {/* Section content */}
      <div className="rounded-lg bg-slate-50 p-3 sm:p-4">
        {section ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <p className="break-words text-sm font-semibold">
                {section.title}
              </p>

              <p className="text-xs text-muted-foreground">
                {section.blockCount} exercise{" "}
                {section.blockCount === 1 ? "block" : "blocks"}
                {status === "draft" && " · Unsaved changes"}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                onClick={onOpen}
              >
                <Pencil className="size-3.5" />

                {status === "draft" ? "Continue Editing" : "Edit Workout"}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={`Delete ${title} section`}
                className="text-destructive hover:bg-red-50"
                disabled={disabled}
                onClick={onDelete}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              No exercises added yet.
            </p>

            <Button
              type="button"
              size="sm"
              disabled={disabled}
              onClick={onOpen}
              className="self-end"
            >
              <Plus className="size-4" />
              Add Exercises
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

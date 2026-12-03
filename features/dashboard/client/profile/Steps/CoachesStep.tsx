"use client";
import { PanelTitle } from "./PanelTitle";
import { PanelSub } from "./PanelSub";
import { SelectLabel } from "./SelectLabel";
import { OnboardingFormData, CoachId } from "@/types/profile";
import { COACHES } from "@/lib/data";
import { cn } from "@/lib/utils";
type Updater = (patch: Partial<OnboardingFormData>) => void;

// ─── Step: Coaches ────────────────────────────────────────────────────────────

interface CoachesStepProps {
  coachId: CoachId | null;
  update: Updater;
}

export function CoachesStep({ coachId, update }: CoachesStepProps) {
  return (
    <div>
      <PanelTitle>Choose your coach</PanelTitle>
      <PanelSub>
        Based on your goals and fitness level, here are your top matches.
      </PanelSub>
      <SelectLabel>Select one</SelectLabel>
      <div className="flex flex-col gap-2.5">
        {COACHES.map((coach) => {
          const selected = coachId === coach.id;
          return (
            <div
              key={coach.id}
              role="radio"
              aria-checked={selected}
              tabIndex={0}
              onClick={() => update({ coachId: coach.id })}
              onKeyDown={(e) =>
                (e.key === " " || e.key === "Enter") &&
                update({ coachId: coach.id })
              }
              className={cn(
                "flex items-start gap-4 w-full px-4 py-4 rounded-xl cursor-pointer",
                "border-[1.5px] transition-all duration-150 select-none",
                "bg-muted hover:border-border",
                selected
                  ? "border-red-700 bg-background"
                  : "border-transparent hover:border-border"
              )}
            >
              {/* Avatar */}
              <div
                className={cn(
                  "w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-medium",
                  coach.avatarBg,
                  coach.avatarColor
                )}
              >
                {coach.initials}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-none mb-1">
                  {coach.name}
                </p>
                <p className="text-xs text-muted-foreground mb-2">
                  {coach.specialty}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {coach.tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "text-[11px] px-2 py-0.5 rounded-full border",
                        selected
                          ? "border-red-200 text-red-700 bg-red-50"
                          : "border-border text-muted-foreground bg-background"
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Radio dot */}
              <div
                className={cn(
                  "mt-1 w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center",
                  "border-[1.5px] bg-background transition-all duration-150",
                  selected ? "border-red-700" : "border-border"
                )}
              >
                {selected && (
                  <div className="w-2 h-2 rounded-full bg-red-700" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

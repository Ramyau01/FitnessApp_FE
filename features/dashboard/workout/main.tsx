"use client";
import { useState, useEffect } from "react";
import {
  Dumbbell,
  Plus,
  X,
  Link2,
  Unlink,
  Layers,
  Check,
  Trash2,
  Sparkles,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { ExerciseLibrary } from "@/features/dashboard/trainer/workout_program/ExerciseSearch/search_ui";
import BottomDrawer from "@/components/BottomDrawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ExerciseBlock,
  createSingleBlock,
  GroupingType,
  normalizeBlocks,
} from "@/types/workoutblocks";
import { trainerAPI } from "@/lib/api/trainers";
import { useDebouncedCallback } from "use-debounce";
import { ExerciseSummaryItem } from "@/types/exercise";
import BlockLayout from "@/features/dashboard/workout/components/BlockLayout";
import { ExerciseCarousel } from "./components/ExerciseCarousel";
import type { SetStateAction } from "react";
import {
  WorkoutDraftPayload,
  WorkoutDraftResponse,
} from "@/types/workoutDraft";
import { GroupingBar } from "@/features/dashboard/workout/components/GroupPanel";
import { useSearchParams, useRouter } from "next/navigation";
import { SectionKey, SECTIONKEYLIST } from "@/types/workoutProgram";
interface MainProps {
  clientUserId: string;
  token: string | null;
}
//pass warmup , strength , stretch in the url
export default function Main({ clientUserId, token }: MainProps) {
  const searchParams = useSearchParams();
  const selectedDraftId = searchParams.get("draftId");
  const raw_section_type = searchParams.get("section");
  const section_type: SectionKey = SECTIONKEYLIST.includes(
    raw_section_type as SectionKey
  )
    ? (raw_section_type as SectionKey)
    : "warmup";

  const isNewPlan = searchParams.get("new") === "true";
  const router = useRouter();
  const [planName, setPlanName] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [version, setVersion] = useState<number | null>(null);
  const [blocks, setBlocks] = useState<ExerciseBlock[]>([]);
  const [isLoadingDraft, setIsLoadingDraft] = useState(true);
  // null = normal view. Otherwise the explicit "Group exercises" mode.
  const [grouping, setGrouping] = useState<GroupingType>(null);
  const totalExercises = blocks.reduce((n, b) => n + b.prescriptions.length, 0);
  const canGroup = totalExercises >= 2;

  async function saveDraft(data: {
    planName: string;
    blocks: ExerciseBlock[];
  }) {
    const payload: WorkoutDraftPayload = {
      clientUserId: clientUserId,
      title: data.planName.trim() || null,
      exerciseBlocks: data.blocks,
      version: null,
    };

    // POST: create the first draft
    if (draftId === null) {
      // Store response.id and response.version

      const response = await trainerAPI.createWorkoutDraft(payload, token);
      setDraftId(response.id);
      setVersion(response.version);
      // The new draft now exists in the database.
      const params = new URLSearchParams(searchParams.toString());
      params.delete("new");

      router.replace(`?${params.toString()}`, { scroll: false });
    } else {
      // PATCH: update the existing draft
      // Store the latest response.version
      const response = await trainerAPI.patchWorkoutDraft(
        draftId,
        payload,
        token
      );
      setVersion(response.version);
    }
  }
  const debouncedSave = useDebouncedCallback(
    (value: { planName: string; blocks: ExerciseBlock[] }) => {
      void saveDraft(value).catch((error) => {
        console.error("Failed to autosave workout draft:", error);
      });
    },
    5000
  );
  useEffect(() => {
    async function loadDraft() {
      if (!selectedDraftId || !token) return;
      try {
        setIsLoadingDraft(true);
        const draft = await trainerAPI.getWorkoutDraft(
          clientUserId,
          selectedDraftId,
          token
        );

        setDraftId(draft.id);
        setPlanName(draft.title ?? "");
        setBlocks(draft.exerciseBlocks ?? []);
        setVersion(draft.version);
      } catch (error) {
        console.error("Failed to load selected draft:", error);
      } finally {
        setIsLoadingDraft(false);
      }
    }

    void loadDraft();
  }, [selectedDraftId, clientUserId, token]);

  useEffect(() => {
    async function loadDrafts() {
      try {
        setIsLoadingDraft(true);

        const drafts: WorkoutDraftResponse[] =
          await trainerAPI.getAllWorkoutDrafts(clientUserId, token);

        // For now, resume the most recently updated draft.
        const draft = drafts[0];

        if (draft) {
          setPlanName(draft.title ?? "");
          setBlocks(draft.exerciseBlocks ?? []);
          setDraftId(draft.id);
          setVersion(draft.version);
        }
        if (isNewPlan) {
          setPlanName("");
          setBlocks([]);
          setDraftId(null);
          setVersion(null);
          setIsLoadingDraft(false);
          return;
        }
      } catch (error) {
        console.error("Failed to load workout drafts:", error);
      } finally {
        setIsLoadingDraft(false);
      }
    }

    if (token) {
      void loadDrafts();
    }
  }, [clientUserId, token, isNewPlan]);
  useEffect(() => {
    if (isLoadingDraft) return;

    // new plan
    if (blocks.length === 0 && !planName.trim()) return;
    // edited plan- draft
    debouncedSave({ planName, blocks });
  }, [isLoadingDraft, planName, blocks, debouncedSave]);

  async function createFirstDraft() {
    if (draftId !== null) return;
    if (!token) {
      throw new Error("No auth token available");
    }

    const payload: WorkoutDraftPayload = {
      clientUserId: clientUserId,
      title: planName.trim() || null,
      exerciseBlocks: blocks,
      version: null,
    };

    const response = await trainerAPI.createWorkoutDraft(payload, token);

    setDraftId(response.id);
    setVersion(response.version);
  }

  function updateBlocks(updater: SetStateAction<ExerciseBlock[]>) {
    setIsSaved(false);
    setBlocks(updater);
  }

  function addExercise(exercise: ExerciseSummaryItem) {
    setBlocks((current) => [
      ...current,
      createSingleBlock(
        {
          id: exercise.id,
          exercise_name: exercise.exercise_name,
          body_part: exercise.body_part,
          short_demo_url: exercise.short_demo_url,
        },
        section_type
      ),
    ]);
  }
  function removeExercise(prescriptionId: string) {
    updateBlocks((current) =>
      normalizeBlocks(
        current.map((b) => ({
          ...b,
          prescriptions: b.prescriptions.filter((p) => p.id !== prescriptionId),
        }))
      )
    );
  }
  function startGrouping() {
    setGrouping({ selected: [], type: null, schemeType: "keep" });
  }
  function cancelGrouping() {
    setGrouping(null);
  }
  function toggleInGrouping(prescriptionId: string) {
    setGrouping((g) => {
      if (!g) return g;
      return {
        ...g,
        selected: g.selected.includes(prescriptionId)
          ? g.selected.filter((id) => id !== prescriptionId)
          : [...g.selected, prescriptionId],
      };
    });
  }

  return (
    <div className="min-h-screen p-4  pb-26  md:pb-0 ">
      {/* Main Workout Layout */}
      <div className="mb-6 flex flex-col gap-4  sm:flex-row sm:justify-between ">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Create Workout page - Workout Builder
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Build a routine, then save it when it is ready for your client.
          </p>
        </div>
        <Button
          className="px-2 sm:px-4"
          disabled={totalExercises === 0 || !!grouping}
          onClick={async () => {
            try {
              await createFirstDraft();
              setIsSaved(true);
            } catch (error) {
              console.error("Failed to create workout draft:", error);
            }
          }}
        >
          {isSaved ? "Workout is Saved Successfully !" : "Save Workout"}
        </Button>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between bg-slate-50 p-5 rounded-xl">
        {/* Workout Plan */}
        <section className="flex flex-col gap-6 min-w-0 lg:flex-1">
          {/* Input - Workout Plan Name */}
          <label className="">
            <h2 className=" font-semibold text-base-content">
              Define a Plan name
            </h2>
            <p className="text-[12px] text-muted-foreground ">
              Set the plan name and configure each exercise
            </p>
            <Input
              className="text-[12px] rounded-xl border border-slate-200 bg-white max-w-md"
              value={planName}
              onChange={(event) => {
                setPlanName(event.target.value);
              }}
              //   value={planName}
              //   onChange={(event) => {
              //     setPlanName(event.target.value);
              //     setIsSaved(false);
              //   }}
              placeholder="e.g Warmup | Push | Stretch  "
            />
          </label>

          {/* Exercise Selection Block */}
          <div>
            <div className="flex items-end justify-between gap-3 mb-2">
              <div>
                <h2 className=" font-semibold text-base-content">Exercises</h2>

                <p className="text-[12px] text-muted-foreground">
                  Grouped exercises are performed back-to-back.
                </p>
              </div>
              <div className="flex gap-2 items-center ">
                {totalExercises > 0 && (
                  <span className="text-sm text-muted-foreground">
                    {totalExercises} selected
                  </span>
                )}

                {!grouping ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!canGroup}
                    onClick={startGrouping}
                  >
                    <Layers className="size-4" />
                    Group exercises
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={cancelGrouping}>
                    Cancel grouping
                  </Button>
                )}
              </div>
            </div>
            {/* Selected Exercises Carousel */}
            <div>
              {totalExercises === 0 ? (
                <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                  Add an exercise from the library to begin building this
                  workout.
                </div>
              ) : (
                <ExerciseCarousel
                  blocks={blocks}
                  grouping={grouping}
                  toggleInGrouping={toggleInGrouping}
                  removeExercise={removeExercise}
                ></ExerciseCarousel>
              )}
            </div>
            {grouping && (
              <GroupingBar
                grouping={grouping}
                onChange={setGrouping}
                onCancel={cancelGrouping}
                onCreate={() => {
                  setGrouping(null);
                }}
                blocks={blocks}
                setBlocks={updateBlocks}
                workout_section_type={section_type}
              />
            )}
          </div>
          {/* Exercise Prescription  Block */}
          <div>
            <BlockLayout
              blocks={blocks}
              setBlocks={setBlocks}
              workout_section_type={section_type}
            />
          </div>
          {/* Add exercise button*/}
          <div className="lg:hidden">
            <BottomDrawer totalExercises={totalExercises}>
              <ExerciseLibrary onAddExercise={addExercise} />
            </BottomDrawer>
          </div>
        </section>
        {/* Desktop exercise library */}
        <aside className="hidden  lg:flex lg:min-w-0   lg:w-90 ">
          <ExerciseLibrary onAddExercise={addExercise} />
        </aside>
      </div>
    </div>
  );
}

"use client";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { trainerAPI } from "@/lib/api/trainers";
import { PlanCard } from "../PlanCard";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import {
  SectionKey,
  WorkoutWeekCreate,
  WorkoutProgramResponse,
  WorkoutPlanCreateRequest,
  WorkoutPlanUpdateRequest,
  WorkoutPlanResponse,
} from "@/types/workoutProgram";
import { ScrollableLayout } from "@/features/dashboard/exercise/workout_program/ScrollableWeekTabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkoutPlanCarousel } from "@/features/dashboard/exercise/workout_program/WeekPlanCarousel";
// "/trainer/[userid]/clients/[id]/program"
export function WorkoutProgramLayout() {
  const router = useRouter();
  const { getToken, isLoaded } = useAuth();
  const params = useParams<{
    userid: string;
    id: string;
  }>();
  const trainerId = params.userid as string;
  const clientId = params.id as string;
  const queryClient = useQueryClient();
  const programQueryKey = ["workout-program", trainerId, clientId] as const;
  const [selectedWeekId, setSelectedWeekId] = useState<string | null>(null);
  // const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const {
    data: workoutProgram,
    isLoading: isLoadingProgram,
    isError: isProgramError,
    error: programError,
  } = useQuery({
    queryKey: programQueryKey,
    queryFn: async () => {
      const token = await getToken();
      if (!token) {
        throw new Error("Authentication token not available");
      }
      // Fetch the workout program for the client
      const program = await trainerAPI.getWorkoutProgram(clientId, token);
      // If the program has no weeks, initialize it with a default week
      if (program.weeks.length === 0) {
        return await trainerAPI.initializeWorkoutProgram(clientId, token);
      }
      return program;
    },
    // enable the query only when the auth state is loaded and both trainerId and clientId are available
    // this prevents the query from running before we have the necessary information to fetch the workout program
    enabled: isLoaded && Boolean(clientId) && Boolean(trainerId),
  });
  const weeks = workoutProgram?.weeks ?? [];
  // Determine the active week ID based on the selected week or default to the first week
  const activeId =
    weeks.find((week) => week.id === selectedWeekId)?.id ?? weeks[0]?.id ?? "";

  //  Add Week Mutation
  const addWeekMutation = useMutation({
    mutationFn: async (payload: WorkoutWeekCreate) => {
      const token = await getToken();
      if (!token) {
        throw new Error("Authentication token not available");
      }
      return await trainerAPI.addWorkoutWeek(clientId, payload, token);
    },
    onSuccess: async (newWeek) => {
      await queryClient.invalidateQueries({ queryKey: programQueryKey });
      setSelectedWeekId(newWeek.id); // Set the newly added week as the active week
    },
  });

  // Delete Week Mutation
  const deleteWeekMutation = useMutation({
    mutationFn: async (weekId: string) => {
      const token = await getToken();
      if (!token) {
        throw new Error("Authentication token not available");
      }
      return await trainerAPI.deleteWorkoutWeek(clientId, weekId, token);
    },
    onSuccess: async (_, deletedWeekId) => {
      const cachedProgram =
        queryClient.getQueryData<WorkoutProgramResponse>(programQueryKey);
      const cachedWeeks = cachedProgram?.weeks ?? [];
      // If the deleted week was the active week, select a new active week
      setSelectedWeekId((currentId) => {
        const currentActiveId =
          cachedWeeks.find((week) => week.id === currentId)?.id ??
          cachedWeeks[0]?.id ??
          null;
        if (currentActiveId !== deletedWeekId) {
          return currentId; // Keep the current active week if it's not the deleted one
        }
        const deletedIndex = cachedWeeks.findIndex(
          (week) => week.id === deletedWeekId
        );
        const remainingWeeks = cachedWeeks.filter(
          (week) => week.id !== deletedWeekId
        );
        return remainingWeeks[Math.max(0, deletedIndex - 1)]?.id ?? null;
      });
      // Deleting a week can also delete its associated plans, sections, drafts and published snapshots.
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: programQueryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: ["workout-drafts", clientId],
        }),
      ]);
    },
  });
  const addPlanMutation = useMutation({
    mutationFn: async (payload: WorkoutPlanCreateRequest) => {
      const token = await getToken();
      if (!token) {
        throw new Error("Authentication token not available");
      }
      return await trainerAPI.addWorkoutPlan(clientId, payload, token);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: programQueryKey });
    },
  });
  // disable the add and delete buttons while a mutation is pending
  const isWeekMutationPending =
    addWeekMutation.isPending || deleteWeekMutation.isPending;
  const isPlanMutationPending = addPlanMutation.isPending;

  async function handleAddPlan(payload: WorkoutPlanCreateRequest) {
    return await addPlanMutation.mutateAsync(payload);
  }

  // If no week is selected, default to the first week
  const {
    data: drafts = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["workout-drafts", clientId],

    queryFn: async () => {
      const token = await getToken();

      if (!token) {
        throw new Error("No auth token available");
      }

      return trainerAPI.getAllWorkoutDrafts(clientId, token);
    },

    enabled: isLoaded && Boolean(clientId),
  });
  const deleteDraftMutation = useMutation({
    mutationFn: async (draftId: string) => {
      const token = await getToken();

      if (!token) {
        throw new Error("No auth token available");
      }

      await trainerAPI.deleteWorkoutDraft(draftId, token);
    },
    // Refetch the list so the card disappears
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["workout-drafts", clientId],
      });
    },
  });

  // callback functions
  async function handleAddWeek(duplicatePreviousWeek: boolean) {
    await addWeekMutation.mutateAsync({
      duplicatePreviousWeek,
      duplicatePlanId: null,
    });
  }
  async function handleDeleteWeek(weekId: string) {
    await deleteWeekMutation.mutateAsync(weekId);
  }

  function handleCreateNewPlan(section_key: SectionKey) {
    router.push(
      `/dashboard/trainer/${trainerId}/clients/${clientId}/program?type=${section_key}&new=true`
    );
  }
  async function handleDeleteDraft(id: string) {
    await deleteDraftMutation.mutateAsync(id);
  }

  const base = `/dashboard/trainer/${trainerId}/clients/${clientId}/program`;
  console.log("Workout Program:", workoutProgram);
  if (!isLoaded || isLoadingProgram) {
    return <div>Loading workout program...</div>;
  }

  if (isProgramError) {
    return <div>{programError.message}</div>;
  }
  if (weeks.length === 0) {
    return <div>No workout weeks available.</div>;
  }
  return (
    <div className="flex flex-col gap-2  bg-accent/10 p-2 md:p-4 md:border-0 md:rounded-xl border border-border">
      <Tabs
        className="w-full "
        value={activeId}
        onValueChange={setSelectedWeekId}
      >
        <ScrollableLayout
          weeks={weeks}
          onAddWeek={handleAddWeek}
          onDeleteWeek={handleDeleteWeek}
          isWeekMutationPending={isWeekMutationPending}
        ></ScrollableLayout>
        {weeks.map((week) => (
          <TabsContent key={week.id} value={week.id}>
            <p>Showing data for week {week.label}</p>
            <WorkoutPlanCarousel
              plans={week.plans}
              weekId={week.id}
              isPlanMutationPending={isPlanMutationPending}
              onAddPlan={handleAddPlan}
              onOpenBuilder={(section_key) => handleCreateNewPlan(section_key)}
              section_drafts={drafts}
              onDeleteDraft={handleDeleteDraft}
              base={base}
            ></WorkoutPlanCarousel>
          </TabsContent>
        ))}
      </Tabs>

      <div className="flex flex-col gap-2  bg-accent/10 p-2 md:p-4 md:border-0 rounded-xl">
        <div className="flex justify-between">
          <p className="text-sm sm:text-base font-extrabold ">Warmup</p>
          {/* Open New Workout Builder */}
          <Button
            className="text-xs sm:text-base "
            onClick={() => handleCreateNewPlan("warmup")}
          >
            <span>
              <Plus className="text-primary-content"></Plus>
            </span>
            <span className="text-primary-content">Add Warmup Exercises</span>
          </Button>
        </div>
        {/* Display the list of workout drafts and workout plans */}
        <PlanSection
          title="Workout Plans"
          count={drafts.length}
          emptyMessage="No workout plans yet. Create one to get started."
        >
          {drafts.map(({ id, title, updatedAt }) => (
            <PlanCard
              key={id}
              variant="draft"
              href={`${base}?draftId=${id}`}
              title={title}
              updatedAt={updatedAt}
              onDelete={() => handleDeleteDraft(id)}
            />
          ))}
        </PlanSection>
        <PlanSection
          title="Drafts"
          count={drafts.length}
          emptyMessage="No drafts. Unfinished plans will show up here."
        >
          {drafts.map(({ id, title, updatedAt }) => (
            <PlanCard
              key={id}
              variant="draft"
              href={`${base}?draftId=${id}`}
              title={title}
              updatedAt={updatedAt}
              onDelete={() => handleDeleteDraft(id)}
            />
          ))}
        </PlanSection>
      </div>
    </div>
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

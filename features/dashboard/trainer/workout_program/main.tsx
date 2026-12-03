import WeekTabs from "@/features/dashboard/trainer/workout_program/components/WeekTabs";
const WorkoutProgram = () => {
  return (
    <div className="min-h-screen p-4  pb-26  md:pb-0 border border-accent">
      {/* Main Workout Layout */}
      <div className="mb-6 flex flex-col gap-4  sm:flex-row sm:justify-between ">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Workout Program Page
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Build a Program, then save it when it is ready for your client.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between p-5 rounded-xl">
        {/* Workout Plan */}
        <WeekTabs></WeekTabs>
      </div>
    </div>
  );
};
export default WorkoutProgram;

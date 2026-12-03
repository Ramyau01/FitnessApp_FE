import { ExerciseSummaryItem } from "@/types/exercise";
import Pagination from "@/components/ui/pagination";
import { Card, CardContent } from "./ui/card";
import Image from "next/image";
const ExerciseLibraryUI = ({
  exerciseDetails,
  totalPages,
}: {
  exerciseDetails: ExerciseSummaryItem[];
  totalPages: number;
}) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Exercise Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {exerciseDetails.map((exercise) => {
          const videoId = getYoutubeVideoId(exercise.short_demo_url);

          return (
            <Card
              key={exercise.id}
              className="overflow-hidden border-0 shadow-md transition-shadow duration-300 hover:shadow-xl py-0 gap-0"
            >
              {/* Video thumbnail */}
              <a
                href={exercise.short_demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-base-200">
                  {videoId ? (
                    <Image
                      src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                      alt={exercise.exercise_name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="text-sm text-base-content/50">
                        Video unavailable
                      </span>
                    </div>
                  )}
                </div>
              </a>

              {/* Exercise name */}
              <CardContent className="p-4">
                <h3 className="line-clamp-2 text-sm font-semibold">
                  {exercise.exercise_name}
                </h3>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex fixed bottom-16 bg-base-200 inset-x-0 py-2 md:static md:bg-base-100 ">
        <Pagination totalPages={totalPages}></Pagination>
      </div>
    </div>
  );
};
export default ExerciseLibraryUI;

const getYoutubeVideoId = (url: string) => {
  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname === "youtu.be") {
      return parsedUrl.pathname.slice(1);
    }

    if (
      parsedUrl.hostname === "youtube.com" ||
      parsedUrl.hostname === "www.youtube.com"
    ) {
      return parsedUrl.searchParams.get("v");
    }

    return null;
  } catch {
    return null;
  }
};

import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ExercisesAIResponse, ExerciseSummaryItem } from "@/types/exercise";
type AiSearchResultsProps = {
  ai_response?: ExercisesAIResponse;
};

const VIDEO_ROWS = [
  [
    { name: "Squat fundamentals", src: "/videos/squat.mp4" },
    { name: "Push-up technique", src: "/videos/push-up.mp4" },
    { name: "Deadlift setup", src: "/videos/deadlift.mp4" },
    { name: "Core stability", src: "/videos/core.mp4" },
    { name: "Bench press form", src: "/videos/bench-press.mp4" },
  ],
  [
    { name: "Lunge variations", src: "/videos/lunges.mp4" },
    { name: "Mobility flow", src: "/videos/mobility.mp4" },
    { name: "Cool-down routine", src: "/videos/cool-down.mp4" },
    { name: "Kettlebell basics", src: "/videos/kettlebell.mp4" },
    { name: "Shoulder warm-up", src: "/videos/shoulder-warmup.mp4" },
  ],
];

const AIExerciseTable = ({
  exercise_list,
}: {
  exercise_list: ExerciseSummaryItem[];
}) => {
  //   "preferred": [],
  //   "conditional": [
  //     {
  //       "id": "dc02d61e-13a4-452e-8636-35ca6d66d91c",
  //       "exercise_name": "Animal Flow Beast Walk",
  //       "short_demo_url": "https://youtu.be/8y-C1wUb-3c"
  //     },
  //     {
  //       "id": "d82ef7f6-6ac3-4604-83a1-5a2a1f2cd8b3",
  //       "exercise_name": "Animal Flow Lateral Bear Crawl",
  //       "short_demo_url": "https://youtu.be/JLtXEZAwNxQ?feature=shared"
  //     },
  //     {
  //       "id": "ed0a12e5-0584-4ab3-afef-dded6625a234",
  //       "exercise_name": "Animal Flow Loaded Beast to Alternating Front Kick Through",
  //       "short_demo_url": "https://youtu.be/lhh2tGD_47g"
  //     },
  //     {
  //       "id": "80f86b1a-fe5a-4232-bf35-8ee8c2208346",
  //       "exercise_name": "Bodyweight Bird Dog",
  //       "short_demo_url": "https://youtu.be/tU-WZsouVjo?si=Ti1JUU03OqgnmtX6"
  //     },
  //     {
  //       "id": "03df186b-8ac8-45ec-8c02-4194ee55ae76",
  //       "exercise_name": "Bodyweight Bird Dog Knee to Elbow",
  //       "short_demo_url": "https://youtu.be/1v4_Vsvk3gc"
  //     },
  //     {
  //       "id": "3c5f2ff2-fe52-4c72-969d-aa0246942697",
  //       "exercise_name": "Bodyweight Ipsilateral Bird Dog",
  //       "short_demo_url": "https://youtu.be/8e1m4FNO7t8"
  //     }
  //   ]
  // }
  return (
    <section className="w-full">
      <Carousel opts={{ align: "start", loop: false }} className="w-full px-10">
        <CarouselContent>
          {exercise_list.map((exercise) => (
            <CarouselItem
              key={exercise.id}
              className="basis-[85%] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <Card className="overflow-hidden rounded-xl py-0">
                <div className="aspect-video bg-muted">
                  <video
                    controls
                    preload="metadata"
                    className="size-full object-cover"
                  >
                    <source src={exercise.short_demo_url} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>

                <p className="truncate px-3 py-2.5 text-sm font-medium">
                  {exercise.exercise_name}
                </p>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-0" />
        <CarouselNext className="right-0" />
      </Carousel>
    </section>
  );
};

export function TwoRowVideoCarousel({ ai_response }: AiSearchResultsProps) {
  console.log("AI exercise data: ", ai_response);
  return (
    // <section className="space-y-6">
    //   {VIDEO_ROWS.map((videos, index) => (
    //     <AIExerciseTable aiPrompt="ai videos" key={index} videos={videos} />
    //   ))}
    // </section>
    // export type ExercisesAIResponse = {
    //   preferred: ExerciseSummaryItem[];
    //   conditional: ExerciseSummaryItem[];
    // }
    <>
      <section className="space-y-6 mt-6">
        {!!ai_response?.preferred?.length && (
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Preferred
            </h3>
            <AIExerciseTable exercise_list={ai_response.preferred} />
          </div>
        )}
        {!!ai_response?.conditional?.length && (
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Conditional
            </h3>
            <AIExerciseTable exercise_list={ai_response.conditional} />
          </div>
        )}
      </section>
    </>
  );
}
export default TwoRowVideoCarousel;

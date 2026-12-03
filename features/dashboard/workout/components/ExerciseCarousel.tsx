import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ExerciseBlock,
  SCHEME_LABELS,
  GROUP_TYPES,
  flattenPrescriptions,
} from "@/types/workoutblocks";
import { Trash2 } from "lucide-react";
interface ExerciseCarouselProps {
  blocks: ExerciseBlock[];
  grouping: {
    selected: string[];
    type: string | null;
    schemeType: string;
  } | null;
  toggleInGrouping: (pid: string) => void;
  removeExercise: (pid: string) => void;
}
export const ExerciseCarousel = ({
  blocks,
  grouping,
  toggleInGrouping,
  removeExercise,
}: ExerciseCarouselProps) => {
  const flat_exercise_block = flattenPrescriptions(blocks);

  return (
    <div className="mb-3">
      <Carousel opts={{ align: "start" }} className="w-full px-10">
        <CarouselContent>
          {flat_exercise_block.map(({ p, block }) => {
            const isGroupedBlock = block.blockType !== "single";
            const isSelected = grouping?.selected.includes(p.id) ?? false;

            return (
              <CarouselItem
                key={p.id}
                className=" basis-1/2 sm:basis-1/3 lg:basis-1/3 xl:basis-1/4"
              >
                <Card
                  className={`h-full overflow-hidden border-slate-200 bg-white py-2 ${
                    isSelected ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <CardHeader className="px-2  pb-2">
                    <div className="flex items-center justify-between gap-2 flex-1 min-w-0">
                      {grouping && (
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleInGrouping(p.id)}
                          aria-label={`Select ${p.exerciseName}`}
                        />
                      )}
                      <CardTitle className="font-semibold text-xs min-w-0 flex-1 ">
                        <div className="flex justify-end">
                          {!grouping && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => removeExercise(p.id)}
                              aria-label={`Remove ${p.exerciseName}`}
                            >
                              <Trash2 className="size-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                        {/* <div className="block truncate">{p.exerciseName}</div> */}
                        <span className="">
                          <span className="block truncate text-sm font-medium">
                            {p.exerciseName}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {p.bodyPart}
                          </span>
                        </span>
                      </CardTitle>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      {/* Set type — always visible */}
                      <Badge variant="secondary">
                        {SCHEME_LABELS[p.scheme.type]}
                      </Badge>
                      {/* Group type — only once the exercise is
                                    actually part of a group */}
                      {isGroupedBlock && (
                        <Badge className="bg-primary/10 text-primary">
                          {GROUP_TYPES[block.blockType].label}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="left-0" />
        <CarouselNext className="right-0" />
      </Carousel>
    </div>
  );
};

{
  /* {blocks.map((block) => (
        <div key={block.id}>
          <p>{block.blockType}</p>
          <p>{block.restAfterBlockSec}</p>
          <p>{block.restBetweenExercisesSec}</p>
          <p>{block.rounds}</p>
          <div>
            {block.prescriptions.map((exercise_pres) => (
              <div key={exercise_pres.id}>
                <p>{exercise_pres.bodyPart}</p>
                <p>{exercise_pres.exerciseName}</p>
                <p>{exercise_pres.scheme.type}</p>

                <p>{exercise_pres.videoUrl}</p>
              </div>
            ))}
          </div>
        </div>
      ))} */
}

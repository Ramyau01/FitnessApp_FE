"use client";

import { exerciseFilters, ExerciseFilters } from "@/types/exercise";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useExerciseFilters } from "@/context/ExerciseFilterContext";
type FilterKey = keyof ExerciseFilters;
const Filter = () => {
  const { filters, toggleFilter } = useExerciseFilters();

  return (
    <div className="p-4">
      {(
        Object.entries(exerciseFilters) as [
          FilterKey,
          (typeof exerciseFilters)[FilterKey]
        ][]
      ).map(([filterKey, { label, options }]) => (
        <div key={filterKey} className="pb-4">
          <h3 className="mb-2 font-semibold">{label}</h3>

          {options.map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <Checkbox
                checked={(filters[filterKey] as string[]).includes(
                  option.value
                )}
                onCheckedChange={(checked) =>
                  toggleFilter(
                    filterKey,
                    option.value as never,
                    Boolean(checked)
                  )
                }
                //   value={option.value}
                className="text-sm"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
          <Separator className="bg-gray-200 my-2"></Separator>
        </div>
      ))}
    </div>
  );
};
export default Filter;

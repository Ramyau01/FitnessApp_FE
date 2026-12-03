"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { exerciseFilters } from "@/types/exercise";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "./ui/separator";
import { exerciseAPI } from "@/lib/api/exercise";
const ExerciseFilters = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  console.log("ExerciseFilters| router: ", router);
  console.log("ExerciseFilters| pathname: ", pathname);
  //   /dashboard/trainer/ca9d9cef-0603-4627-a83c-7d18fab3f179/exercises
  //   console.log("ExerciseFilters| searchParams: ", params.get("page"));
  //   console.log("ExerciseFilters| searchParams: ", params.entries());

  function handleFilterChange(
    filter_key: string,
    value: string,
    checked: boolean
  ) {
    const params = new URLSearchParams(searchParams.toString());
    if (checked) {
      params.append(filter_key, value);
    } else {
      const values = params.getAll(filter_key).filter((item) => item !== value);

      params.delete(filter_key);

      values.forEach((item) => {
        params.append(filter_key, item);
      });
    }
    // Reset pagination when filter changes
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <div className="p-4">
      {Object.entries(exerciseFilters).map(
        ([filterKey, { label, options }]) => (
          <div key={filterKey} className="pb-4">
            <h3 className="mb-2 font-semibold">{label}</h3>

            {options.map((option) => (
              <label key={option.value} className="flex items-center gap-2">
                <Checkbox
                  checked={searchParams
                    .getAll(filterKey)
                    .includes(option.value)}
                  onCheckedChange={(checked) =>
                    handleFilterChange(filterKey, option.value, checked)
                  }
                  value={option.value}
                  className="text-sm"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
            <Separator className="bg-gray-200 my-2"></Separator>
          </div>
        )
      )}
    </div>
  );
};
export default ExerciseFilters;

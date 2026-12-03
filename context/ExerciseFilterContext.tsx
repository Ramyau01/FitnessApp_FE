"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { ExerciseFilters, EMPTY_FILTERS } from "@/types/exercise";

type FilterKey = keyof ExerciseFilters;
type FilterContextValue = {
  filters: ExerciseFilters;
  toggleFilter: (filterKey: FilterKey, value: string, checked: boolean) => void;
  resetFilters: () => void;
};

const FilterContext = createContext<FilterContextValue | null>(null);

export function ExerciseFilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<ExerciseFilters>(EMPTY_FILTERS);

  const toggleFilter = useCallback(
    (filterKey: FilterKey, value: string, checked: boolean) => {
      setFilters((current) => {
        const existing = current[filterKey] ?? [];
        const next = checked
          ? [...existing, value]
          : existing.filter((v) => v !== value);
        return { ...current, [filterKey]: next };
      });
    },
    []
  );

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  return (
    <FilterContext value={{ filters, toggleFilter, resetFilters }}>
      {children}
    </FilterContext>
  );
}
// hook
export function useExerciseFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error(
      "useExerciseFilters must be used within an ExerciseFilterProvider"
    );
  }
  return context;
}

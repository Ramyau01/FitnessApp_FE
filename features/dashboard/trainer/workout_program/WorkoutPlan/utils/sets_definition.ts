import type { SetScheme, SetSchemeType } from "@/types/workoutplan";

export function defaultSchemeFor(type: SetSchemeType): SetScheme {
  switch (type) {
    case "straight":
      return { type, sets: 3, reps: 10, loadPct: 70, restSec: 90 };
    case "cluster":
      return {
        type,
        clusters: 4,
        repsPerCluster: 3,
        intraClusterRestSec: 15,
        interSetRestSec: 120,
        loadPct: 85,
      };
    case "drop_set":
      return { type, drops: 2, loadDropPct: 20 };
    case "pyramid":
      return {
        type,
        steps: [
          { loadPct: 60, reps: 12 },
          { loadPct: 75, reps: 8 },
          { loadPct: 85, reps: 5 },
        ],
      };
  }
}

import {
  defaultSchemeForSection,
  Prescription,
  SchemeType,
} from "@/types/workoutblocks";
import { SectionKey } from "@/types/workoutProgram";
import { Trash2 } from "lucide-react";
import { SCHEME_LABELS, GROUP_TYPES } from "@/types/workoutblocks";
import SchemeFields from "@/features/dashboard/workout/components/SetSelection";

interface ExerciseSlotProps {
  prescription: Prescription;
  label: string | undefined;
  onUpdate: (updated_prescription: Prescription) => void;
  onRemove: () => void;
  workout_section_type: SectionKey;
}

export default function ExerciseSlot({
  prescription,
  label,
  onUpdate,
  onRemove,
  workout_section_type,
}: ExerciseSlotProps) {
  function changeSchemeType(type: SchemeType) {
    onUpdate({
      ...prescription,
      isOverridden: true,
      scheme: defaultSchemeForSection(workout_section_type, type),
    });
  }

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          {label && (
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-teal-50 text-[11px] font-semibold text-teal-700">
              {label}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {prescription.exerciseName}
            </p>
            <p className="text-[11px] text-slate-500">
              {prescription.bodyPart}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={prescription.scheme.type}
            onChange={(e) => changeSchemeType(e.target.value as SchemeType)}
            className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            {Object.entries(SCHEME_LABELS).map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
          <button
            onClick={onRemove}
            className="text-slate-300 hover:text-red-500 transition-colors"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      <SchemeFields
        scheme={prescription.scheme}
        onChange={(scheme) =>
          onUpdate({ ...prescription, isOverridden: true, scheme })
        }
      />
    </div>
  );
}

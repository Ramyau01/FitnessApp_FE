import { Link2, Unlink } from "lucide-react";
import ExerciseSlot from "@/features/dashboard/workout/components/ExerciseSlot";
import { ExerciseBlock, Prescription, SchemeType } from "@/types/workoutblocks";
import { SectionKey } from "@/types/workoutProgram";
interface BlockCardProps {
  block: ExerciseBlock;
  onUpdatePrescription: (pid: string, updates: Prescription) => void;
  onRemovePrescription: (pid: string) => void;
  onUngroup: () => void;
  onApplySchemeToAll: (type: SchemeType) => void;
  workout_section_type: SectionKey;
}
export default function BlockCard({
  block,
  onUpdatePrescription,
  onRemovePrescription,
  onUngroup,
  onApplySchemeToAll,
  workout_section_type,
}: BlockCardProps) {
  // BlockType = "single" | "superset" | "compound_set" | "circuit";
  const isGrouped = block.blockType !== "single";

  const schemeTypes = new Set(block.prescriptions.map((p) => p.scheme.type));
  const commonScheme = schemeTypes.size === 1 ? [...schemeTypes][0] : "mixed";

  // block -> {
  //   id: string;
  //   blockType: BlockType;
  //   rounds: number;
  //   restBetweenExercisesSec: number;
  //   restAfterBlockSec: number;
  //   prescriptions: Prescription[];
  // }

  //newly created single block not grouped)
  // blockType: "single"
  // id: "m7cbq9dq"
  // prescriptions: [{
  //  bodyPart:  "abdominals"
  // exerciseName:"Animal Flow Beast Walk"
  // id:"dc02d61e-13a4-452e-8636-35ca6d66d91c"
  // isOverridden: false
  // scheme :{type: 'straight', sets: 3, reps: 10, loadPct: 70, restSec: 90}
  // videoUrl :"https://youtu.be/8y-C1wUb-3c"
  //}]
  // restAfterBlockSec:90
  //restBetweenExercisesSec:0
  // rounds:3
  return (
    <div
      className={`rounded-xl border bg-white ${
        isGrouped ? "border-teal-200" : "border-slate-200"
      }`}
    >
      {/* {isGrouped && (
        <div className="border-b border-teal-100 bg-teal-50/40 px-4 py-3 rounded-t-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Link2 className="size-3.5 text-teal-600" />
              <span className="text-sm font-semibold text-slate-900">
                {GROUP_TYPES[block.blockType].label}
              </span>
              <span className="text-[11px] text-slate-500">
                {block.prescriptions.length} exercises
              </span>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={commonScheme}
                onChange={(e) =>
                  e.target.value !== "mixed" &&
                  onApplySchemeToAll(e.target.value)
                }
                className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-teal-500/30"
                title="Set type for every exercise in this group"
              >
                {commonScheme === "mixed" && (
                  <option value="mixed" disabled>
                    Set type: mixed
                  </option>
                )}
                {Object.entries(SCHEME_LABELS).map(([value, text]) => (
                  <option key={value} value={value}>
                    All: {text}
                  </option>
                ))}
              </select>
              <button
                onClick={onUngroup}
                className="flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-500 hover:bg-white hover:text-slate-800 transition-colors"
              >
                <Unlink className="size-3.5" /> Ungroup
              </button>
            </div>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            {restSummary(block)}
          </p>
        </div>
      )} */}
      <div
        className={
          isGrouped
            ? "mx-4 my-4 border-l-2 border-teal-200 pl-4 divide-y divide-slate-100"
            : "mx-4 my-4 divide-y divide-slate-100"
        }
      >
        {block.prescriptions.map((prescription, index) => (
          <ExerciseSlot
            key={prescription.id}
            prescription={prescription}
            label={isGrouped ? String.fromCharCode(65 + index) : undefined}
            onUpdate={(updated_prescription) =>
              onUpdatePrescription(prescription.id, updated_prescription)
            }
            onRemove={() => onRemovePrescription(prescription.id)}
            workout_section_type={workout_section_type}
          />
        ))}
      </div>
      {/* <div
        className={
          isGrouped
            ? "mx-4 my-4 border-l-2 border-teal-200 pl-4 divide-y divide-slate-100"
            : "mx-4 my-4 divide-y divide-slate-100"
        }
      >
        {block.prescriptions.map((prescription, index) => (
          <p key={prescription.id}>{prescription.exerciseName}</p>
        ))}
      </div> */}
    </div>
  );
}

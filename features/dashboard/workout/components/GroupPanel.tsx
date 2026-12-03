import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import {
  SCHEME_LABELS,
  GROUP_TYPES,
  createBlock,
  defaultSchemeForSection,
  effectiveGroupType,
  normalizeBlocks,
  validGroupTypes,
  ExerciseBlock,
  GroupingType,
  SchemeType,
} from "@/types/workoutblocks";
import { SectionKey } from "@/types/workoutProgram";
import { Dispatch, SetStateAction } from "react";
interface GroupingBarProps {
  grouping: GroupingType;
  onChange: Dispatch<SetStateAction<GroupingType>>;
  onCancel: () => void;
  onCreate: () => void;
  blocks: ExerciseBlock[];
  setBlocks: Dispatch<SetStateAction<ExerciseBlock[]>>;
  workout_section_type: SectionKey;
}

export function GroupingBar({
  grouping,
  onChange,
  onCancel,
  onCreate,
  blocks,
  setBlocks,
  workout_section_type,
}: GroupingBarProps) {
  const count = grouping?.selected.length ?? 0;
  const valid = validGroupTypes(count);
  const effective = effectiveGroupType(count, grouping?.type);

  function createGroup() {
    if (!effective) return;
    const ids = new Set(grouping?.selected);
    const { type } = grouping;

    setBlocks((current) => {
      const picked = current
        .flatMap((b) => b.prescriptions)
        .filter((p) => ids.has(p.id))
        .map((p) =>
          type === "keep"
            ? p
            : {
                ...p,
                isOverridden: true,
                scheme: defaultSchemeForSection(workout_section_type, type),
              }
        );

      const insertAt = current.findIndex((b) =>
        b.prescriptions.some((p) => ids.has(p.id))
      );

      const stripped = current.map((b) => ({
        ...b,
        prescriptions: b.prescriptions.filter((p) => !ids.has(p.id)),
      }));

      return normalizeBlocks([
        ...stripped.slice(0, insertAt),
        createBlock(effective, picked),
        ...stripped.slice(insertAt),
      ]);
    });

    onCreate();
  }

  return (
    <div className="rounded-lg border border-primary/30 bg-primary/[0.03] p-3 space-y-3">
      <p className="text-xs text-muted-foreground">
        {count < 2
          ? "Select at least 2 exercises above."
          : GROUP_TYPES[effective]?.hint}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(GROUP_TYPES).map(([key, t]) => {
          const enabled = valid.includes(key);
          const active = effective === key;
          return (
            <button
              key={key}
              type="button"
              disabled={!enabled}
              onClick={() => onChange({ ...grouping, type: key })}
              className={`h-8 rounded-md border px-3 text-xs font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : enabled
                  ? "border-border bg-background hover:bg-muted"
                  : "border-border/50 bg-muted text-muted-foreground/50 cursor-not-allowed"
              }`}
            >
              {t.label} <span className="opacity-70">({t.range})</span>
            </button>
          );
        })}

        <select
          value={grouping?.type}
          onChange={(e) => onChange({ ...grouping, type: e.target.value })}
          className="h-8 rounded-md border border-border bg-background px-2 text-xs"
        >
          <option value="keep">Keep each exercise's own set type</option>
          {Object.entries(SCHEME_LABELS).map(([value, text]) => (
            <option key={value} value={value}>
              All: {text}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!effective}
          onClick={createGroup}
        >
          <Check className="size-4" />
          {effective
            ? `Create ${GROUP_TYPES[effective].label.toLowerCase()}`
            : "Create group"}
        </Button>
      </div>
    </div>
  );
}

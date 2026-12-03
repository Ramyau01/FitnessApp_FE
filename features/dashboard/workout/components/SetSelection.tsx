import { ExerciseScheme } from "@/types/workoutblocks";
import { Plus, X } from "lucide-react";

interface FieldProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
}
function Field({ label, value, onChange, suffix }: FieldProps) {
  return (
    <label className="block">
      <span className="block text-[11px] font-medium text-slate-500 mb-1">
        {label}
      </span>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-8 rounded-md border border-slate-200 bg-white px-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
        />
        {suffix && (
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}
interface SchemeFieldProps {
  scheme: ExerciseScheme;
  onChange: (scheme: ExerciseScheme) => void;
}

export default function SchemeFields({ scheme, onChange }: SchemeFieldProps) {
  if (scheme.type === "straight") {
    return (
      <div className="mt-3 grid grid-cols-4 gap-2">
        <Field
          label="Sets"
          value={scheme.sets}
          onChange={(v) => onChange({ ...scheme, sets: v })}
        />
        <Field
          label="Reps"
          value={scheme.reps}
          onChange={(v) => onChange({ ...scheme, reps: v })}
        />
        <Field
          label="Load"
          value={scheme.loadPct}
          onChange={(v) => onChange({ ...scheme, loadPct: v })}
          suffix="%"
        />
        <Field
          label="Rest"
          value={scheme.restSec}
          onChange={(v) => onChange({ ...scheme, restSec: v })}
          suffix="s"
        />
      </div>
    );
  }
  if (scheme.type === "cluster") {
    return (
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2">
        <Field
          label="Clusters"
          value={scheme.clusters}
          onChange={(v) => onChange({ ...scheme, clusters: v })}
        />
        <Field
          label="Reps/cluster"
          value={scheme.repsPerCluster}
          onChange={(v) => onChange({ ...scheme, repsPerCluster: v })}
        />
        <Field
          label="Intra-rest"
          value={scheme.intraClusterRestSec}
          onChange={(v) => onChange({ ...scheme, intraClusterRestSec: v })}
          suffix="s"
        />
        <Field
          label="Inter-rest"
          value={scheme.interSetRestSec}
          onChange={(v) => onChange({ ...scheme, interSetRestSec: v })}
          suffix="s"
        />
        <Field
          label="Load"
          value={scheme.loadPct}
          onChange={(v) => onChange({ ...scheme, loadPct: v })}
          suffix="%"
        />
      </div>
    );
  }
  if (scheme.type === "drop_set") {
    return (
      <div className="mt-3 grid grid-cols-2 gap-2 max-w-xs">
        <Field
          label="Drops"
          value={scheme.drops}
          onChange={(v) => onChange({ ...scheme, drops: v })}
        />
        <Field
          label="Load drop"
          value={scheme.loadDropPct}
          onChange={(v) => onChange({ ...scheme, loadDropPct: v })}
          suffix="%"
        />
      </div>
    );
  }
  // pyramid
  return (
    <div className="mt-3 space-y-2">
      {scheme.steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-4 text-[11px] text-slate-400 tabular-nums">
            {i + 1}
          </span>
          <div className="w-24">
            <Field
              label="Load"
              value={step.loadPct}
              suffix="%"
              onChange={(v) => {
                const steps = [...scheme.steps];
                steps[i] = { ...steps[i], loadPct: v };
                onChange({ ...scheme, steps });
              }}
            />
          </div>
          <div className="w-20">
            <Field
              label="Reps"
              value={step.reps}
              onChange={(v) => {
                const steps = [...scheme.steps];
                steps[i] = { ...steps[i], reps: v };
                onChange({ ...scheme, steps });
              }}
            />
          </div>
          <button
            onClick={() =>
              onChange({
                ...scheme,
                steps: scheme.steps.filter((_, si) => si !== i),
              })
            }
            className="mt-4 text-slate-300 hover:text-red-500 transition-colors"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}
      <button
        onClick={() =>
          onChange({
            ...scheme,
            steps: [...scheme.steps, { loadPct: 70, reps: 8 }],
          })
        }
        className="flex items-center gap-1 text-[12px] font-medium text-teal-700 hover:text-teal-800"
      >
        <Plus className="size-3.5" /> Add step
      </button>
    </div>
  );
}

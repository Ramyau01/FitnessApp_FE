"use client";
import { Link2, Plus, Sparkles, Trash2, Unlink, X } from "lucide-react";

import {
  SCHEME_LABELS,
  GROUP_TYPES,
  createBlock,
  defaultSchemeFor,
  normalizeBlocks,
} from "@/types/workoutblocks";

// ---------- small primitives ----------

function Field({ label, value, onChange, suffix }) {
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

function Badge({ children, tone = "slate" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-600",
    teal: "bg-teal-50 text-teal-700",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

// ---------- scheme editing ----------

function SchemeFields({ scheme, onChange }) {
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

function ExerciseSlot({ prescription, label, onUpdate, onRemove }) {
  function changeSchemeType(type) {
    onUpdate({ isOverridden: true, scheme: defaultSchemeFor(type) });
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
          {prescription.isOverridden ? (
            <Badge tone="amber">Custom</Badge>
          ) : (
            <Badge tone="teal">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="size-2.5" />
                AI
              </span>
            </Badge>
          )}
          <select
            value={prescription.scheme.type}
            onChange={(e) => changeSchemeType(e.target.value)}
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
        onChange={(scheme) => onUpdate({ isOverridden: true, scheme })}
      />
    </div>
  );
}

function restSummary(block) {
  if (block.blockType === "circuit") {
    return `${block.rounds} rounds · ${block.restBetweenExercisesSec}s between exercises · ${block.restAfterBlockSec}s after block`;
  }
  return `No rest between exercises · ${block.restAfterBlockSec}s after block`;
}

function BlockCard({
  block,
  onUpdatePrescription,
  onRemovePrescription,
  onUngroup,
  onApplySchemeToAll,
}) {
  const isGrouped = block.blockType !== "single";

  const schemeTypes = new Set(block.prescriptions.map((p) => p.scheme.type));
  const commonScheme = schemeTypes.size === 1 ? [...schemeTypes][0] : "mixed";

  return (
    <div
      className={`rounded-xl border bg-white ${
        isGrouped ? "border-teal-200" : "border-slate-200"
      }`}
    >
      {isGrouped && (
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
      )}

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
            onUpdate={(updates) =>
              onUpdatePrescription(prescription.id, updates)
            }
            onRemove={() => onRemovePrescription(prescription.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ---------- Block: controlled, no local state ----------
// blocks / setBlocks come from WorkoutBuilder. This component only edits
// existing blocks — creating groups happens via the carousel + GroupingBar
// in WorkoutBuilder, not here.

export default function Block({ blocks, setBlocks }) {
  function updatePrescription(blockId, prescriptionId, updates) {
    setBlocks((current) =>
      current.map((b) =>
        b.id !== blockId
          ? b
          : {
              ...b,
              prescriptions: b.prescriptions.map((p) =>
                p.id === prescriptionId ? { ...p, ...updates } : p
              ),
            }
      )
    );
  }

  function removePrescription(blockId, prescriptionId) {
    setBlocks((current) =>
      normalizeBlocks(
        current.map((b) =>
          b.id !== blockId
            ? b
            : {
                ...b,
                prescriptions: b.prescriptions.filter(
                  (p) => p.id !== prescriptionId
                ),
              }
        )
      )
    );
  }

  function applySchemeToAll(blockId, schemeType) {
    setBlocks((current) =>
      current.map((b) =>
        b.id !== blockId
          ? b
          : {
              ...b,
              prescriptions: b.prescriptions.map((p) => ({
                ...p,
                isOverridden: true,
                scheme: defaultSchemeFor(schemeType),
              })),
            }
      )
    );
  }

  function ungroup(blockId) {
    setBlocks((current) =>
      current.flatMap((b) =>
        b.id !== blockId
          ? [b]
          : b.prescriptions.map((p) => createBlock("single", [p]))
      )
    );
  }

  if (blocks.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
        Add exercises in Step 2 to design the program.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {blocks.map((block) => (
        <BlockCard
          key={block.id}
          block={block}
          onUpdatePrescription={(pid, updates) =>
            updatePrescription(block.id, pid, updates)
          }
          onRemovePrescription={(pid) => removePrescription(block.id, pid)}
          onUngroup={() => ungroup(block.id)}
          onApplySchemeToAll={(type) => applySchemeToAll(block.id, type)}
        />
      ))}
    </div>
  );
}

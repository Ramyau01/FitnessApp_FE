"use client";
import React, { useState } from "react";
import {
  Dumbbell,
  Plus,
  X,
  Link2,
  Unlink,
  Layers,
  Check,
  Trash2,
  Sparkles,
  Search,
  SlidersHorizontal,
} from "lucide-react";

// ---------- config ----------

const SCHEME_LABELS = {
  straight: "Straight sets",
  cluster: "Cluster set",
  drop_set: "Drop set",
  pyramid: "Pyramid",
};

// A group is just exercises done back-to-back. The type only decides how many
// exercises it takes and what the rest rules look like.
const GROUP_TYPES = {
  superset: {
    label: "Superset",
    range: "2",
    min: 2,
    max: 2,
    hint: "Two exercises back-to-back, no rest between.",
  },
  compound_set: {
    label: "Compound set",
    range: "2",
    min: 2,
    max: 2,
    hint: "Two exercises for the same muscle group, back-to-back.",
  },
  circuit: {
    label: "Circuit",
    range: "3+",
    min: 3,
    max: Infinity,
    hint: "Three or more exercises, repeated for several rounds.",
  },
};

function defaultSchemeFor(type) {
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
    default:
      return { type: "straight", sets: 3, reps: 10, loadPct: 70, restSec: 90 };
  }
}

const uid = () => Math.random().toString(36).slice(2, 10);

function validGroupTypes(count) {
  return Object.entries(GROUP_TYPES)
    .filter(([, t]) => count >= t.min && count <= t.max)
    .map(([key]) => key);
}

// The type that will actually be used: the one the trainer clicked if it fits
// the number of selected exercises, otherwise the first one that does.
function effectiveGroupType(count, chosen) {
  const valid = validGroupTypes(count);
  return valid.includes(chosen) ? chosen : valid[0] ?? null;
}

function createBlock(blockType, prescriptions) {
  return {
    id: uid(),
    blockType,
    rounds: 3,
    restBetweenExercisesSec: blockType === "circuit" ? 15 : 0,
    restAfterBlockSec: 90,
    prescriptions,
  };
}

// Drop empty blocks; a "group" left with one exercise is a single block again.
function normalizeBlocks(blocks) {
  return blocks
    .filter((b) => b.prescriptions.length > 0)
    .map((b) =>
      b.prescriptions.length === 1 && b.blockType !== "single"
        ? { ...b, blockType: "single" }
        : b
    );
}

// ---------- mock data ----------

const initialBlocks = [
  {
    id: "b1",
    blockType: "single",
    rounds: 3,
    restBetweenExercisesSec: 0,
    restAfterBlockSec: 90,
    prescriptions: [
      {
        id: "p1",
        exerciseName: "Barbell Back Squat",
        bodyPart: "Legs",
        isOverridden: false,
        scheme: {
          type: "cluster",
          clusters: 4,
          repsPerCluster: 3,
          intraClusterRestSec: 15,
          interSetRestSec: 120,
          loadPct: 85,
        },
      },
    ],
  },
  {
    id: "b2",
    blockType: "superset",
    rounds: 3,
    restBetweenExercisesSec: 0,
    restAfterBlockSec: 90,
    prescriptions: [
      {
        id: "p2",
        exerciseName: "Dumbbell Bench Press",
        bodyPart: "Chest",
        isOverridden: false,
        scheme: {
          type: "straight",
          sets: 3,
          reps: 10,
          loadPct: 70,
          restSec: 0,
        },
      },
      {
        id: "p3",
        exerciseName: "Cable Row",
        bodyPart: "Back",
        isOverridden: true,
        scheme: { type: "drop_set", drops: 2, loadDropPct: 20 },
      },
    ],
  },
  {
    id: "b3",
    blockType: "single",
    rounds: 3,
    restBetweenExercisesSec: 0,
    restAfterBlockSec: 90,
    prescriptions: [
      {
        id: "p4",
        exerciseName: "Walking Lunge",
        bodyPart: "Legs",
        isOverridden: false,
        scheme: {
          type: "pyramid",
          steps: [
            { loadPct: 60, reps: 12 },
            { loadPct: 75, reps: 8 },
            { loadPct: 85, reps: 5 },
          ],
        },
      },
    ],
  },
  {
    id: "b4",
    blockType: "single",
    rounds: 3,
    restBetweenExercisesSec: 0,
    restAfterBlockSec: 90,
    prescriptions: [
      {
        id: "p5",
        exerciseName: "Overhead Press",
        bodyPart: "Shoulders",
        isOverridden: false,
        scheme: {
          type: "straight",
          sets: 3,
          reps: 8,
          loadPct: 75,
          restSec: 90,
        },
      },
    ],
  },
];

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

// ---------- blocks (normal view) ----------

function restSummary(block) {
  if (block.blockType === "circuit") {
    return `${block.rounds} rounds · ${block.restBetweenExercisesSec}s between exercises · ${block.restAfterBlockSec}s after block`;
  }
  return `No rest between exercises · ${block.restAfterBlockSec}s after block`;
}

function BlockCard({
  block,
  canGroup,
  onUpdatePrescription,
  onRemovePrescription,
  onUngroup,
  onApplySchemeToAll,
  onStartGrouping,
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

      <button
        disabled={!isGrouped && !canGroup}
        onClick={() => onStartGrouping(block.prescriptions.map((p) => p.id))}
        className="flex w-full items-center gap-1.5 border-t border-slate-100 px-4 py-2.5 text-[12px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors rounded-b-xl disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <Layers className="size-3.5" />
        {isGrouped
          ? "Add exercise to this group"
          : "Group with other exercises"}
      </button>
    </div>
  );
}

// ---------- grouping mode ----------

function GroupingPanel({ grouping, onChange, onCancel, onCreate }) {
  const count = grouping.selected.length;
  const valid = validGroupTypes(count);
  const effective = effectiveGroupType(count, grouping.type);

  const status =
    count < 2
      ? "Select at least 2 exercises."
      : effective
      ? GROUP_TYPES[effective].hint
      : "";

  return (
    <div className="sticky top-4 z-10 rounded-xl border border-teal-300 bg-white p-4 shadow-lg shadow-teal-900/5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-teal-600" />
            <h2 className="text-sm font-semibold text-slate-900">
              Group exercises
            </h2>
          </div>
          <p className="mt-1 text-[13px] text-slate-500">
            Tick the exercises to perform back-to-back, then choose how to group
            them.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
          {count} selected
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-1.5 text-[11px] font-medium text-slate-500">
            Group type
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(GROUP_TYPES).map(([key, t]) => {
              const enabled = valid.includes(key);
              const active = effective === key;
              return (
                <button
                  key={key}
                  disabled={!enabled}
                  onClick={() => onChange({ ...grouping, type: key })}
                  className={`h-8 rounded-md border px-3 text-xs font-medium transition-colors ${
                    active
                      ? "border-teal-600 bg-teal-600 text-white"
                      : enabled
                      ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      : "border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed"
                  }`}
                >
                  {t.label} <span className="opacity-70">({t.range})</span>
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 min-h-4 text-[11px] text-slate-500">{status}</p>
        </div>

        <label className="block sm:w-52">
          <span className="mb-1.5 block text-[11px] font-medium text-slate-500">
            Set type
          </span>
          <select
            value={grouping.schemeType}
            onChange={(e) =>
              onChange({ ...grouping, schemeType: e.target.value })
            }
            className="h-8 w-full rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <option value="keep">Keep each exercise's own</option>
            {Object.entries(SCHEME_LABELS).map(([value, text]) => (
              <option key={value} value={value}>
                All: {text}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="h-9 rounded-lg px-4 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
        >
          Cancel
        </button>
        <button
          disabled={!effective}
          onClick={onCreate}
          className="h-9 rounded-lg bg-teal-600 px-4 text-sm font-medium text-white hover:bg-teal-700 transition-colors disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          {effective
            ? `Create ${GROUP_TYPES[effective].label.toLowerCase()}`
            : "Create group"}
        </button>
      </div>
    </div>
  );
}

function GroupingPicker({ blocks, selected, onToggle }) {
  const rows = blocks.flatMap((block) =>
    block.prescriptions.map((p) => ({ p, block }))
  );

  return (
    <div className="space-y-2">
      {rows.map(({ p, block }) => {
        const isSelected = selected.includes(p.id);
        const inGroup = block.blockType !== "single";
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onToggle(p.id)}
            className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
              isSelected
                ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500"
                : "border-slate-200 bg-white hover:bg-slate-50"
            }`}
          >
            <span
              className={`grid size-5 shrink-0 place-items-center rounded border ${
                isSelected
                  ? "border-teal-600 bg-teal-600 text-white"
                  : "border-slate-300 bg-white"
              }`}
            >
              {isSelected && <Check className="size-3.5" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-slate-900">
                {p.exerciseName}
              </span>
              <span className="block text-[11px] text-slate-500">
                {p.bodyPart}
              </span>
            </span>
            {inGroup && (
              <Badge tone="teal">
                In {GROUP_TYPES[block.blockType].label.toLowerCase()}
              </Badge>
            )}
            <Badge>{SCHEME_LABELS[p.scheme.type]}</Badge>
          </button>
        );
      })}
    </div>
  );
}

// ---------- page ----------

export default function WorkoutPlanGroupingMockup() {
  const [blocks, setBlocks] = useState(initialBlocks);
  // null = normal view. Otherwise the explicit "Group exercises" mode.
  const [grouping, setGrouping] = useState(null);

  const totalExercises = blocks.reduce((n, b) => n + b.prescriptions.length, 0);
  const canGroup = totalExercises >= 2;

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

  function startGrouping(preselectedIds = []) {
    setGrouping({ selected: preselectedIds, type: null, schemeType: "keep" });
  }

  function toggleInGrouping(prescriptionId) {
    setGrouping((g) => ({
      ...g,
      selected: g.selected.includes(prescriptionId)
        ? g.selected.filter((id) => id !== prescriptionId)
        : [...g.selected, prescriptionId],
    }));
  }

  function createGroup() {
    const type = effectiveGroupType(grouping.selected.length, grouping.type);
    if (!type) return;

    const ids = new Set(grouping.selected);
    const { schemeType } = grouping;

    setBlocks((current) => {
      // Picked exercises in the order they appear in the plan.
      const picked = current
        .flatMap((b) => b.prescriptions)
        .filter((p) => ids.has(p.id))
        .map((p) =>
          schemeType === "keep"
            ? p
            : { ...p, isOverridden: true, scheme: defaultSchemeFor(schemeType) }
        );

      // The group takes the spot of the earliest block it pulled from.
      const insertAt = current.findIndex((b) =>
        b.prescriptions.some((p) => ids.has(p.id))
      );

      const stripped = current.map((b) => ({
        ...b,
        prescriptions: b.prescriptions.filter((p) => !ids.has(p.id)),
      }));

      return normalizeBlocks([
        ...stripped.slice(0, insertAt),
        createBlock(type, picked),
        ...stripped.slice(insertAt),
      ]);
    });

    setGrouping(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* header */}
        {/* <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Lower + Push Day
            </h1>
            <div className="mt-1.5 flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-teal-600" />
              <p className="text-[13px] text-slate-500">
                Suggested from goal:{" "}
                <span className="font-medium text-slate-700">
                  Muscular endurance
                </span>
              </p>
            </div>
          </div>
          <button
            disabled={!!grouping}
            className="h-9 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 transition-colors disabled:opacity-40"
          >
            Save plan
          </button>
        </div> */}

        {/* section header with the explicit entry point */}
        {!grouping && (
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Exercises{" "}
                <span className="font-normal text-slate-400">
                  · {totalExercises}
                </span>
              </h2>
              <p className="text-[12px] text-slate-500">
                Grouped exercises are performed back-to-back.
              </p>
            </div>
            <button
              disabled={!canGroup}
              onClick={() => startGrouping()}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 text-sm font-medium text-teal-700 hover:bg-teal-50 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Layers className="size-4" /> Group exercises
            </button>
          </div>
        )}

        {/* body: normal blocks OR the grouping picker */}
        {grouping ? (
          <div className="space-y-3">
            <GroupingPanel
              grouping={grouping}
              onChange={setGrouping}
              onCancel={() => setGrouping(null)}
              onCreate={createGroup}
            />
            <GroupingPicker
              blocks={blocks}
              selected={grouping.selected}
              onToggle={toggleInGrouping}
            />
          </div>
        ) : (
          <div className="space-y-3">
            {blocks.map((block) => (
              <BlockCard
                key={block.id}
                block={block}
                canGroup={canGroup}
                onUpdatePrescription={(pid, updates) =>
                  updatePrescription(block.id, pid, updates)
                }
                onRemovePrescription={(pid) =>
                  removePrescription(block.id, pid)
                }
                onUngroup={() => ungroup(block.id)}
                onApplySchemeToAll={(type) => applySchemeToAll(block.id, type)}
                onStartGrouping={startGrouping}
              />
            ))}
          </div>
        )}

        {!grouping && (
          <button className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
            <Plus className="size-4" /> Add exercise
          </button>
        )}

        {/* exercise library preview, collapsed reference */}
        {/* <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 mb-3">
            <Dumbbell className="size-4 text-slate-700" />
            <h2 className="text-sm font-semibold text-slate-900">
              Exercise library
            </h2>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-slate-400" />
              <input
                placeholder="Search exercises"
                className="w-full h-9 rounded-md border border-slate-200 bg-white pl-8 pr-2 text-sm outline-none focus:ring-2 focus:ring-teal-500/30"
                readOnly
              />
            </div>
            <button className="h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50">
              <SlidersHorizontal className="size-4" />
            </button>
          </div>
        </div> */}
      </div>
    </div>
  );
}

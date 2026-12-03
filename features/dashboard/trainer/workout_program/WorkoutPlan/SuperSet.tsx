"use client";
import React, { useState } from "react";
import {
  Dumbbell,
  Plus,
  X,
  Link2,
  Trash2,
  Sparkles,
  Search,
  SlidersHorizontal,
} from "lucide-react";

// ---------- mock data ----------

const initialBlocks = [
  {
    id: "b1",
    blockType: "single",
    restAfterBlockSec: 120,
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
        scheme: {
          type: "drop_set",
          drops: 2,
          loadDropPct: 20,
          repTarget: "to_failure",
        },
      },
    ],
  },
  {
    id: "b3",
    blockType: "single",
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
];

const SCHEME_LABELS = {
  straight: "Straight sets",
  cluster: "Cluster set",
  drop_set: "Drop set",
  pyramid: "Pyramid",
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
      return { type, drops: 2, loadDropPct: 20, repTarget: "to_failure" };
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

// ---------- small primitives (shadcn-flavored) ----------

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

function ExerciseSlot({ prescription, onUpdate, onRemove }) {
  function changeSchemeType(type) {
    onUpdate({ isOverridden: true, scheme: defaultSchemeFor(type) });
  }

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {prescription.exerciseName}
          </p>
          <p className="text-[11px] text-slate-500">{prescription.bodyPart}</p>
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
            {Object.entries(SCHEME_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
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

function BlockCard({
  block,
  onUpdateBlock,
  onUpdatePrescription,
  onRemovePrescription,
}) {
  const isGrouped = block.blockType !== "single";

  return (
    <div
      className={`rounded-xl border bg-white ${
        isGrouped ? "border-teal-200" : "border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-2">
          {isGrouped && <Link2 className="size-3.5 text-teal-600" />}
          <select
            value={block.blockType}
            onChange={(e) => onUpdateBlock({ blockType: e.target.value })}
            className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <option value="single">Single exercise</option>
            <option value="superset">Superset</option>
            <option value="circuit">Circuit</option>
          </select>
        </div>
        {isGrouped && (
          <span className="text-[11px] text-slate-400">
            no rest between · {block.restAfterBlockSec}s after block
          </span>
        )}
      </div>

      <div
        className={
          isGrouped
            ? "mx-4 mb-4 border-l-2 border-teal-200 pl-4 divide-y divide-slate-100"
            : "mx-4 mb-4 divide-y divide-slate-100"
        }
      >
        {block.prescriptions.map((prescription) => (
          <ExerciseSlot
            key={prescription.id}
            prescription={prescription}
            onUpdate={(updates) =>
              onUpdatePrescription(prescription.id, updates)
            }
            onRemove={() => onRemovePrescription(prescription.id)}
          />
        ))}
      </div>

      <button className="flex w-full items-center gap-1.5 border-t border-slate-100 px-4 py-2.5 text-[12px] font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors rounded-b-xl">
        <Plus className="size-3.5" />
        {isGrouped
          ? "Add exercise to this group"
          : "Group with another exercise"}
      </button>
    </div>
  );
}

// ---------- page ----------

export default function WorkoutPlanMockup() {
  const [blocks, setBlocks] = useState(initialBlocks);

  function updateBlock(blockId, updates) {
    setBlocks((current) =>
      current.map((b) => (b.id === blockId ? { ...b, ...updates } : b))
    );
  }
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
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* header */}
        <div className="flex items-start justify-between gap-4">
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
          <button className="h-9 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 transition-colors">
            Save plan
          </button>
        </div>

        {/* blocks */}
        <div className="space-y-3">
          {blocks.map((block) => (
            <BlockCard
              key={block.id}
              block={block}
              onUpdateBlock={(updates) => updateBlock(block.id, updates)}
              onUpdatePrescription={(pid, updates) =>
                updatePrescription(block.id, pid, updates)
              }
              onRemovePrescription={(pid) => removePrescription(block.id, pid)}
            />
          ))}
        </div>

        <button className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
          <Plus className="size-4" /> Add exercise
        </button>

        {/* exercise library preview, collapsed reference */}
        <div className="rounded-xl border border-slate-200 bg-white p-4">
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
        </div>
      </div>
    </div>
  );
}

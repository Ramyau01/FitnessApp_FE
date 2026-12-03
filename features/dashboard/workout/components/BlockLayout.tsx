"use client";
import type { Dispatch, SetStateAction } from "react";
import {
  SCHEME_LABELS,
  GROUP_TYPES,
  createBlock,
  SchemeType,
  defaultSchemeForSection,
  normalizeBlocks,
} from "@/types/workoutblocks";
import { SectionKey } from "@/types/workoutProgram";

import { ExerciseBlock, Prescription } from "@/types/workoutblocks";
import BlockCard from "@/features/dashboard/workout/components/BlockCard";

function restSummary(block) {
  if (block.blockType === "circuit") {
    return `${block.rounds} rounds · ${block.restBetweenExercisesSec}s between exercises · ${block.restAfterBlockSec}s after block`;
  }
  return `No rest between exercises · ${block.restAfterBlockSec}s after block`;
}

interface BlockProps {
  blocks: ExerciseBlock[];
  setBlocks: Dispatch<SetStateAction<ExerciseBlock[]>>;
  workout_section_type: SectionKey;
}

export default function BlockLayout({
  blocks,
  setBlocks,
  workout_section_type,
}: BlockProps) {
  function updatePrescription(
    blockId: string,
    prescriptionId: string,
    updates: Prescription
  ) {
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

  function removePrescription(blockId: string, prescriptionId: string) {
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

  function applySchemeToAll(blockId: string, type: SchemeType) {
    setBlocks((current) =>
      current.map((b) =>
        b.id !== blockId
          ? b
          : {
              ...b,
              prescriptions: b.prescriptions.map((p) => ({
                ...p,
                isOverridden: true,
                scheme: defaultSchemeForSection(workout_section_type, type),
              })),
            }
      )
    );
  }

  function ungroup(blockId: string) {
    setBlocks((current) =>
      current.flatMap((b) =>
        b.id !== blockId
          ? [b]
          : b.prescriptions.map((p) => createBlock("single", [p]))
      )
    );
  }

  console.log("SELECTED EXERCISES ARE: ", blocks);

  return (
    <div className="space-y-3">
      {blocks.map((block) => (
        <BlockCard
          key={block.id}
          block={block}
          workout_section_type={workout_section_type}
          onUpdatePrescription={(pid, updates) =>
            updatePrescription(block.id, pid, updates)
          }
          onRemovePrescription={(pid) => removePrescription(block.id, pid)}
          onUngroup={() => ungroup(block.id)}
          onApplySchemeToAll={(type: SchemeType) =>
            applySchemeToAll(block.id, type)
          }
        />
      ))}
    </div>
  );
}

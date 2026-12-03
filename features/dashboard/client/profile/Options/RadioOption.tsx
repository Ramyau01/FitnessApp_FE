import { cn } from "@/lib/utils";

// ─── Radio Option Row ──────────────────────────────────────────────────────────

interface RadioOptionProps {
  label: string;
  description?: string;
  selected: boolean;
  onSelect: () => void;
}

export function RadioOption({
  label,
  description,
  selected,
  onSelect,
}: RadioOptionProps) {
  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && onSelect()}
      className={cn(
        "flex items-start gap-4 w-full px-4 py-3.5 rounded-lg cursor-pointer",
        "border-[1.5px] transition-all duration-150 select-none",
        "bg-muted hover:border-border",
        selected
          ? "border-red-700 bg-background"
          : "border-transparent hover:border-border"
      )}
    >
      <div
        className={cn(
          "mt-0.5 w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150 bg-background",
          selected ? "border-red-700" : "border-border"
        )}
      >
        {selected && <div className="w-2 h-2 rounded-full bg-red-700" />}
      </div>
      <div>
        <p className="text-sm font-medium leading-none">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </div>
    </div>
  );
}

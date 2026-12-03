import { cn } from "@/lib/utils";
// ───  Dropdown Input Option Row ──────────────────────────────────────────────────────────

interface GenderSelectOptionProps {
  value: string | null;
  onChange: (value: string) => void;
  onBlur: (value: string | null) => void;
  error?: string;
}
const GENDER_OPTIONS = [
  { gender_value: "male", label: "Male" },
  { gender_value: "female", label: "Female" },
  { gender_value: "non-binary", label: "Non-binary" },
  { gender_value: "prefer-not-to-say", label: "Prefer not to say" },
];

export function GenderSelectOption({
  value,
  onChange,
  onBlur,
  error,
}: GenderSelectOptionProps) {
  const isFilled = value !== null;

  return (
    <div
      className={cn(
        "flex items-center gap-4 w-full px-4 py-3.5 rounded-lg",
        "border-[1.5px] transition-all duration-150",
        "bg-muted",
        isFilled ? "border-red-700 bg-background" : "border-transparent"
      )}
    >
      {/* <div
        className={cn(
          "w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150 bg-background",
          isFilled ? "border-red-700" : "border-border"
        )}
      >
        {isFilled && <div className="w-2 h-2 rounded-full bg-red-700" />}
      </div> */}

      <p className="text-sm font-medium flex-1">Gender</p>

      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => onBlur(value)}
        className={cn(
          "bg-transparent outline-none text-sm text-right",
          "border-b-[1.5px] transition-colors duration-150 pb-0.5 cursor-pointer"
          // isFilled
          //   ? "border-red-700 text-foreground"
          //   : "border-border text-muted-foreground"
        )}
      >
        <option value="" disabled>
          Select
        </option>
        {GENDER_OPTIONS.map((opt) => (
          <option key={opt.gender_value} value={opt.gender_value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

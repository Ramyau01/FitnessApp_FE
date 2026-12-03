import { cn } from "@/lib/utils";
// ───  Number Input Option Row ──────────────────────────────────────────────────────────
interface NumberInputOptionProps {
  label: string;
  unit: string;
  value: number | null;
  onChange: (value: number | null) => void;
  placeholder?: string;
  min?: number;
  max?: number;
}

export function NumberInputOption({
  label,
  unit,
  value,
  onChange,
  placeholder = "0",
  min,
  max,
}: NumberInputOptionProps) {
  const isFilled = value !== null && value !== 0;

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
          "mt-0.5 w-[18px] h-[18px] rounded-full flex-shrink-0 flex items-center justify-center",
          "border-[1.5px] transition-all duration-150 bg-background",
          isFilled ? "border-red-700" : "border-border"
        )}
      >
        {isFilled && <div className="w-2 h-2 rounded-full bg-red-700" />}
      </div> */}

      <p className="text-sm font-medium flex-1">{label}</p>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={min}
          max={max}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(isNaN(parsed) ? null : parsed);
          }}
          className={cn(
            "w-20 text-right bg-transparent border-b-[1.5px] outline-none",
            "text-sm font-medium placeholder:text-muted-foreground",
            "transition-colors duration-150",
            isFilled ? "border-red-700" : "border-border"
          )}
        />
        <span className="text-xs text-muted-foreground w-6">{unit}</span>
      </div>
    </div>
  );
}

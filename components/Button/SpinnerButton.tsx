import { LoaderIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

export function SpinnerButton() {
  return (
    <div className="flex items-center gap-6 text-accent">
      <Spinner className="size-8 "></Spinner>
      Loading ...
    </div>
  );
}

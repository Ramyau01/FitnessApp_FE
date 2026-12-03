"use client";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ExerciseSearch from "./ExerciseSearch";
import { ConditionItem } from "@/types/exercise";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

type AiSearchInputProps = {
  ai_cache?: ConditionItem[] | null;
};

export function AiSearchInput({ ai_cache }: AiSearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleClick() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "ai");
    router.push(`${pathname}?${params.toString()}`);
  }

  function handleAiSuggestion(suggestion: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "ai");
    // params.set("aiPrompt", suggestion);
    params.set("query", suggestion);
    params.set("cache", "true");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="relative">
      <ExerciseSearch></ExerciseSearch>
      <Button
        type="button"
        size="sm"
        className="absolute top-1/2 right-1.5 h-9 -translate-y-1/2 rounded-full px-3 sm:h-10 z-50"
      >
        <Sparkles className="size-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </Button>
      <DropdownMenu
        onOpenChange={(open) => {
          if (open) handleClick();
        }}
      >
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            size="sm"
            className="absolute top-1/2 right-1.5 h-9 -translate-y-1/2 rounded-full px-3 sm:h-10 z-50"
          >
            <Sparkles className="size-4" />
            <span className="hidden sm:inline">Ask AI</span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-72 z-50 bg-accent/20">
          <DropdownMenuLabel>Ask AI</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {ai_cache?.map((suggestion) => (
            <DropdownMenuItem
              key={suggestion.condition_name}
              onSelect={() => handleAiSuggestion(suggestion.condition_name)}
              className="cursor-pointer py-2.5"
            >
              <Sparkles className="size-4 text-primary" />
              <span>{suggestion.condition_description}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {/* <AiAssistantDrawer></AiAssistantDrawer> */}
    </div>
  );
}

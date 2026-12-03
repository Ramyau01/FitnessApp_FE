"use client";

import { Bot, Send, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConditionItem } from "@/types/exercise";
import { Sparkles } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

type Props = {
  onClick: () => void;
  ai_cache?: ConditionItem[] | null;
};
const AIChatContent = ({ ai_cache, onClick }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("");
  function sendMessage() {
    if (!message.trim()) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "ai");
    params.set("prompt", message);
    params.set("cache", "false");
    router.push(`${pathname}?${params.toString()}`);

    console.log(message); // Replace with your AI API call.
    setMessage("");
  }
  function handleAiSuggestion(suggestion: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "ai");
    params.set("prompt", suggestion);
    params.set("cache", "true");
    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <div className="h-full">
      <header className="flex items-center justify-between border-b px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
            <Bot className="size-4" />
          </span>
          <h2 className="font-semibold">AI Assistant</h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          //   onClick={() => setIsOpen(false)}
          onClick={onClick}
          aria-label="Close AI assistant"
        >
          <X className="size-4" />
        </Button>
      </header>

      <main className="flex-1 space-y-4 overflow-y-auto p-5">
        <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm">
          How can I help you today?
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Suggested questions
          </p>
          {ai_cache?.map((suggestion) => (
            <Button
              key={suggestion.condition_name}
              type="button"
              variant="outline"
              className="h-auto w-full justify-start whitespace-normal text-left"
              onClick={() => handleAiSuggestion(suggestion.condition_name)}
            >
              <Sparkles className="size-4 text-primary" />
              <span>{suggestion.condition_description}</span>
            </Button>
          ))}
        </div>
      </main>

      <footer className="border-t p-4">
        <div className="relative">
          <Input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") sendMessage();
            }}
            placeholder="Ask AI anything..."
            className="h-11 pr-12"
          />

          <Button
            type="button"
            size="icon"
            onClick={sendMessage}
            disabled={!message.trim()}
            className="absolute top-1/2 right-1 size-9 -translate-y-1/2"
            aria-label="Send message"
          >
            <Send className="size-4" />
          </Button>
        </div>
      </footer>
    </div>
  );
};
export default AIChatContent;

// <DropdownMenuContent align="end" className="w-72 z-50 bg-accent/20">
//   <DropdownMenuLabel>Ask AI</DropdownMenuLabel>
//   <DropdownMenuSeparator />

//   {ai_cache?.map((suggestion) => (
//     <DropdownMenuItem
//       key={suggestion.condition_name}
//       onSelect={() => handleAiSuggestion(suggestion.condition_name)}
//       className="cursor-pointer py-2.5"
//     >
//       <Sparkles className="size-4 text-primary" />
//       <span>{suggestion.condition_description}</span>
//     </DropdownMenuItem>
//   ))}
// </DropdownMenuContent>;

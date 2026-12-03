// "use client";

// import { FormEvent, useState } from "react";
// import { Bot, Send, Sparkles } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   Drawer,
//   DrawerClose,
//   DrawerContent,
//   DrawerFooter,
//   DrawerHeader,
//   DrawerTitle,
//   DrawerTrigger,
// } from "@/components/ui/drawer";

// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import { Textarea } from "@/components/ui/textarea";

// const SUGGESTIONS = [
//   "Create a workout plan",
//   "Recommend exercises for beginners",
//   "Explain this exercise",
// ];

// export function AiAssistantDrawer() {
//   const [message, setMessage] = useState("");

//   function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (!message.trim()) return;

//     // Send `message` to your AI endpoint here.
//     console.log("AI prompt:", message);
//     setMessage("");
//   }

//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button className="gap-2">
//           <Sparkles className="size-4" />
//           AI Assistant
//         </Button>
//       </SheetTrigger>

//       <SheetContent
//         side="right"
//         className="flex w-full max-w-[calc(100vw-1rem)] flex-col p-0 sm:max-w-md"
//       >
//         <SheetHeader className="border-b px-5 py-4 text-left">
//           <SheetTitle className="flex items-center gap-2">
//             <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
//               <Bot className="size-4" />
//             </span>
//             AI Assistant
//           </SheetTitle>
//           <SheetDescription>
//             Ask for workout ideas, exercise guidance, or plan suggestions.
//           </SheetDescription>
//         </SheetHeader>

//         <div className="flex-1 overflow-y-auto px-5 py-6">
//           <div className="rounded-xl bg-muted p-4 text-sm">
//             Hi! How can I help with your fitness plan today?
//           </div>

//           <div className="mt-6 space-y-2">
//             <p className="text-xs font-medium text-muted-foreground">
//               Try asking
//             </p>

//             {SUGGESTIONS.map((suggestion) => (
//               <Button
//                 key={suggestion}
//                 type="button"
//                 variant="outline"
//                 className="h-auto w-full justify-start whitespace-normal text-left"
//                 onClick={() => setMessage(suggestion)}
//               >
//                 {suggestion}
//               </Button>
//             ))}
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="border-t p-4">
//           <div className="relative">
//             <Textarea
//               value={message}
//               onChange={(event) => setMessage(event.target.value)}
//               placeholder="Ask the AI assistant..."
//               className="min-h-24 resize-none pb-12"
//             />

//             <Button
//               type="submit"
//               size="icon"
//               disabled={!message.trim()}
//               className="absolute right-2 bottom-2 size-8 rounded-lg"
//               aria-label="Send message"
//             >
//               <Send className="size-4" />
//             </Button>
//           </div>
//         </form>
//       </SheetContent>
//     </Sheet>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import AIChatContent from "./AIChatContent";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/components/mediaQuery";
import { ConditionItem } from "@/types/exercise";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
type AiSearchInputProps = {
  ai_cache?: ConditionItem[];
};

export function AiAssistantDrawer({ ai_cache }: AiSearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  //   const [message, setMessage] = useState("");

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  function handleClick() {
    const params = new URLSearchParams(searchParams.toString());
    const query = params.get("query");
    if (query) {
      params.delete("query");
    }
    const prompt = params.get("prompt");
    if (prompt) {
      params.delete("prompt");
    }
    params.set("mode", "ai");
    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(true);
  }
  function handleCloseClick() {
    console.log("I am clicked");
    const params = new URLSearchParams(searchParams.toString());
    const mode = params.get("mode");
    if (mode) {
      params.delete("mode");
    }
    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(false);
  }

  return (
    <div>
      <Button
        type="button"
        size="sm"
        onClick={() => handleClick()}
        className="rounded-full"
        // className="absolute top-1/2 right-1.5 h-9 -translate-y-1/2 rounded-full px-3 sm:h-10 z-50"
      >
        <Sparkles className="size-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </Button>

      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close AI assistant"
        onClick={() => handleCloseClick()}
        className={`fixed inset-0 z-40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* Custom right-side drawer */}
      {isDesktop ? (
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="AI Assistant"
          className={`fixed top-0 right-0 z-50 flex h-dvh w-full max-w-md flex-col border-l bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <AIChatContent ai_cache={ai_cache} onClick={() => setIsOpen(false)} />
        </aside>
      ) : (
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="AI Assistant"
          className={`fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] max-h-[700px] w-full flex-col rounded-t-2xl border-t bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <AIChatContent ai_cache={ai_cache} onClick={() => setIsOpen(false)} />
        </aside>
      )}
    </div>
  );
}

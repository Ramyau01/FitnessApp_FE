"use client";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

// type Props = {
//   onClick: () => void;
// };
const SearchWithAskAi = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleAskAi() {
    console.log("SearchWithAskAi");
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "ai");
    router.push(`${pathname}?${params.toString()}`);
  }
  return (
    <div>
      <Button size="sm" onClick={() => handleAskAi()}>
        <Sparkles className="size-4" />
        Ask AI
      </Button>
    </div>
  );
};

export default SearchWithAskAi;

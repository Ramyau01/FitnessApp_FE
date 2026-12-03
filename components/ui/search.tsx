"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useDebouncedCallback } from "use-debounce";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    console.log(`Searching... ${term}`);
    const params = new URLSearchParams(searchParams);
    const mode = params.get("mode");
    const aiPrompt = params.get("aiPrompt");
    const cache = params.get("cache");
    params.set("page", "1");
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    if (mode) {
      params.delete("mode");
    }
    if (aiPrompt) {
      params.delete("aiPrompt");
    }
    if (cache) {
      params.delete("cache");
    }

    console.log(pathname);
    console.log(params);
    replace(`${pathname}?${params.toString()}`);
  }, 500);
  return (
    <div className="relative flex flex-1 shrink-0 border rounded-3xl border-gray-300 overflow-hidden bg-base-200/40 shadow-lg shadow-black-500/50 ">
      <label htmlFor="search" className="sr-only">
        Start your search
      </label>
      <input
        id="search"
        // className="peer block w-full rounded-md border border-gray-200 py-2.25 pl-10 text-sm outline-2 placeholder:text-black"
        className="peer block w-full py-2.25 pl-10 text-sm outline-2 placeholder:text-gray"
        placeholder={placeholder}
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("query")?.toString()}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}

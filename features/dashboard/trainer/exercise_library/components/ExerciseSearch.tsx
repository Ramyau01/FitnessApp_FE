"use client";

import Search from "@/components/ui/search";
const ExerciseSearch = () => {
  // const router = useRouter();
  // const pathname = usePathname();
  // const searchParams = useSearchParams();
  // const handleSearch = (value: string) => {
  //   const params = new URLSearchParams(searchParams.toString());
  //   params.set("query", value);
  //   params.set("page", "1");
  //   params.delete("mode"); // back to exercise mode
  //   params.delete("aiPrompt");
  //   router.push(`${pathname}?${params.toString()}`);
  // };
  return (
    <div className="flex-1">
      <Search placeholder="Search exercises" />
    </div>
  );
};
export default ExerciseSearch;

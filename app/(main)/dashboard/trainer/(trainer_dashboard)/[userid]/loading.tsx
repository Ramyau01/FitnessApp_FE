// import { Suspense } from "react";

export default function Loading() {
  // Or a custom loading skeleton component
  return (
    <div className="space-y-4 p-6">
      <div className="h-8 w-1/3 bg-gray-200 animate-pulse rounded-md" />
      <div className="h-40 bg-gray-200 animate-pulse rounded-xl" />
      <div className="h-40 bg-gray-200 animate-pulse rounded-xl" />
    </div>
  );
}

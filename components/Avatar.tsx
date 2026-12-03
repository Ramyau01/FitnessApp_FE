"use client";

import Image from "next/image";
import { useState } from "react";

type AvatarProps = {
  src?: string;
  alt?: string;
  className?: string;
};

export default function Avatar({
  src,
  alt = "User",
  className = "",
}: AvatarProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative  overflow-hidden rounded-full border border-gray-200 dark:border-gray-600 ${className}`}
    >
      {/* Skeleton */}
      {isLoading && !showFallback && (
        <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700" />
      )}

      {/* Image */}
      {!showFallback && (
        <Image
          src={src!}
          alt={alt}
          fill
          sizes="(max-width: 640px) 32px, (max-width: 768px) 40px, 48px"
          //   sizes="(max-width: 640px) 32px, 40px"
          className={`object-cover transition-opacity duration-300 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
        />
      )}

      {/* Fallback */}
      {showFallback && (
        <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700">
          <span className="text-gray-500 dark:text-gray-300 font-medium">
            {alt
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}

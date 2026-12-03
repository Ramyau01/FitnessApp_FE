"use client";

import { useRef, useState } from "react";
import ArrowRightCircle20SolidIcon from "@/components/icons/RightIcon";
import ArrowLeftCircle16SolidIcon from "@/components/icons/LeftIcon";

type CarouselProps = {
  slides: React.ReactNode[];
};

export default function ProfileCarousel({ slides }: CarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const scrollToIndex = (index: number) => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    containerRef.current.scrollTo({
      left: width * index,
      behavior: "smooth",
    });

    setCurrent(index);
  };

  const nextSlide = () => {
    if (current < slides.length - 1) {
      scrollToIndex(current + 1);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      scrollToIndex(current - 1);
    }
  };

  const handleScroll = () => {
    if (!containerRef.current) return;

    const scrollLeft = containerRef.current.scrollLeft;
    const width = containerRef.current.clientWidth;

    const index = Math.round(scrollLeft / width);
    setCurrent(index);
  };

  return (
    <div className="relative w-full ">
      {/* Slides */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar"
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="min-w-full snap-center flex justify-center items-center p-2"
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="absolute inset-0 flex justify-between items-center px-3 pointer-events-none">
        <button
          onClick={prevSlide}
          className="pointer-events-auto text-white text-2xl"
        >
          <ArrowLeftCircle16SolidIcon />
        </button>

        <button
          onClick={nextSlide}
          className="pointer-events-auto text-white text-2xl"
        >
          <ArrowRightCircle20SolidIcon />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-2 w-full flex justify-center gap-2 pb-6">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => scrollToIndex(i)}
            className={`h-2 w-2 rounded-full cursor-pointer transition-all ${
              i === current ? "bg-white scale-110" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

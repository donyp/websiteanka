"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HeroSlide } from "@/lib/types";

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const activeSlides = slides
    .filter((s) => s.active)
    .sort((a, b) => a.order - b.order)
    .slice(-5);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  if (activeSlides.length === 0) return null;
  const activeIndex = index % activeSlides.length;

  return (
    <div className="relative max-w-[300px] sm:max-w-[330px] mx-auto lg:ml-auto lg:mr-0">
      <div className="relative rounded-2xl overflow-hidden bg-[#32305a] shadow-2xl aspect-[4/5]">
        {activeSlides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={slide.id}
              href={slide.linkHref || "/catalog"}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={`group absolute inset-0 block transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title || "Poster Promo"}
                width={1080}
                height={1350}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </Link>
          );
        })}
      </div>

      {activeSlides.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {activeSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className="p-2 flex items-center justify-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-7 bg-brand-yellow"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

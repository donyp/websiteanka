"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar } from "lucide-react";

export interface HeroArticleSlide {
  id: string;
  title: string;
  slug: string;
  category?: string;
  dateLabel: string;
  authorName: string;
  imageUrl: string;
}

export function HeroCarousel({ articles }: { articles: HeroArticleSlide[] }) {
  const activeSlides = articles.slice(0, 5);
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
    <div className="relative w-full">
      <div className="relative rounded-2xl overflow-hidden bg-[#32305a] shadow-2xl border border-white/10 aspect-[3/2]">
        {activeSlides.map((article, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={`group absolute inset-0 block transition-opacity duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={article.imageUrl}
                alt={article.title}
                width={1280}
                height={853}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#191733]/95 via-[#191733]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-2.5">
                {article.category && (
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-yellow text-[#3d3b6b] text-[11px] font-extrabold uppercase tracking-wider">
                    {article.category}
                  </span>
                )}
                <h2 className="font-display text-lg sm:text-xl lg:text-[22px] font-extrabold text-white leading-snug line-clamp-2 group-hover:text-brand-yellow transition-colors">
                  {article.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/85">
                  <span className="font-semibold text-white">
                    {article.authorName}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>{article.dateLabel}</span>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {activeSlides.length > 1 && (
        <div className="flex items-center justify-center gap-1 mt-2.5">
          {activeSlides.map((a, idx) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Artikel ${idx + 1}: ${a.title}`}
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

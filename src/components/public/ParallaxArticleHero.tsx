"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Calendar, Clock, User } from "lucide-react";

export function ParallaxArticleHero({
  title,
  category,
  imageUrl,
  dateLabel,
  readTime,
  author,
  fallbackAuthorName,
}: {
  title: string;
  category?: string;
  imageUrl: string;
  dateLabel: string;
  readTime?: string;
  author?: {
    name: string;
    slug: string;
    avatarUrl: string;
  };
  fallbackAuthorName: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0) {
          setOffsetY(window.scrollY * 0.35);
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const authorName = author?.name || fallbackAuthorName;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[420px] sm:min-h-[480px] flex items-end overflow-hidden bg-[#262447] text-white pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Parallax Background Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 will-change-transform pointer-events-none"
        style={{
          transform: `translate3d(0, ${offsetY}px, 0) scale(1.12)`,
        }}
      >
        <img
          src={imageUrl}
          alt=""
          width={1440}
          height={720}
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ANKA Navy Editorial Contrast Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1f1d3d]/95 via-[#3d3b6b]/75 to-[#262447]/65 pointer-events-none"
      />

      {/* Left-Aligned ANKA Editorial Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/75">
          <Link href="/" className="hover:text-[#FFD400] transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <Link
            href="/articles"
            className="hover:text-[#FFD400] transition-colors"
          >
            Artikel
          </Link>
          {category && (
            <>
              <span>/</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFD400] text-[#3d3b6b] font-extrabold uppercase tracking-wider text-[11px]">
                {category}
              </span>
            </>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl">
          {title}
        </h1>

        <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white/90 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5">
          {author ? (
            <Link
              href={`/authors/${author.slug}`}
              className="inline-flex items-center gap-2.5 font-semibold hover:text-[#FFD400] transition-colors"
            >
              <img
                src={author.avatarUrl || "/uploads/anka/anka-logo-dark.png"}
                alt={authorName}
                className="w-7 h-7 rounded-full object-cover bg-white border border-white/40"
              />
              <span>{authorName}</span>
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <User className="w-4 h-4 text-[#FFD400]" aria-hidden="true" />
              <span>{authorName}</span>
            </span>
          )}

          <span className="hidden sm:inline text-white/30">|</span>

          <span className="inline-flex items-center gap-1.5 text-white/85">
            <Calendar className="w-4 h-4 text-[#FFD400]" aria-hidden="true" />
            <span>{dateLabel}</span>
          </span>

          {readTime && (
            <>
              <span className="hidden sm:inline text-white/30">|</span>
              <span className="inline-flex items-center gap-1.5 text-white/85">
                <Clock className="w-4 h-4 text-[#FFD400]" aria-hidden="true" />
                <span>{readTime}</span>
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

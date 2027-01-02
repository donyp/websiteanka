"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { User } from "lucide-react";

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
      className="relative min-h-[420px] sm:min-h-[480px] flex items-center justify-center overflow-hidden bg-[#262447] text-white pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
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

      {/* Centered ANKA Editorial Content */}
      <div className="relative z-10 max-w-4xl w-full mx-auto text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-white/75">
          <Link href="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <Link
            href="/articles"
            className="hover:text-white transition-colors"
          >
            Artikel
          </Link>
          {category && (
            <>
              <span>/</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#3d3b6b] font-extrabold uppercase tracking-wider text-[11px]">
                {category}
              </span>
            </>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl mx-auto">
          {title}
        </h1>

        <div className="flex items-center justify-center gap-3.5 pt-1 text-left">
          {author ? (
            <Link href={`/authors/${author.slug}`} className="shrink-0">
              <img
                src={author.avatarUrl || "/uploads/anka/anka-logo-dark.png"}
                alt={authorName}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover bg-white border-2 border-white/80 shadow-sm"
              />
            </Link>
          ) : (
            <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
          )}

          <div className="min-w-0">
            <div className="text-sm sm:text-base font-bold text-white leading-snug">
              {author ? (
                <Link
                  href={`/authors/${author.slug}`}
                  className="hover:underline underline-offset-4"
                >
                  Oleh {authorName}
                </Link>
              ) : (
                <span>Oleh {authorName}</span>
              )}
            </div>
            <div className="text-xs sm:text-sm text-white/80 mt-0.5">
              <span>{dateLabel}</span>
              {readTime && (
                <span>
                  {" · "}
                  {/baca/i.test(readTime) ? readTime : `${readTime} baca`}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

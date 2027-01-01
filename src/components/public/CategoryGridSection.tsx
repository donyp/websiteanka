"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Category } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";
import { ScrollReveal } from "./ScrollReveal";

export function CategoryGridSection({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-brand-navy text-white py-18 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal variant="clip" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-2">
              PILIHAN KATEGORI
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Jelajahi Kategori Produk
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-yellow hover:underline"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, idx) => {
            const hiddenOnMobile = !expanded && idx >= 8;
            return (
              <ScrollReveal
                key={cat.id}
                delay={Math.min(idx * 55, 330)}
                className={hiddenOnMobile ? "hidden lg:flex" : "flex"}
              >
                <Link
                  href={`/catalog?category=${cat.slug}`}
                  className="w-full group rounded-2xl bg-[#32305a] hover:bg-[#4b4880] border border-white/10 hover:border-brand-yellow/70 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden transition-all duration-300 flex flex-col justify-between"
                >
                <div className="aspect-[4/3] w-full flex items-center justify-center px-3 pt-3 pb-1">
                  {cat.imageUrl ? (
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-2xl bg-white/10 group-hover:bg-brand-yellow/15 flex items-center justify-center text-brand-yellow transition-colors">
                      <CategoryIcon name={cat.iconName} className="w-12 h-12" />
                    </div>
                  )}
                </div>
                <div className="px-5 pb-5 pt-2">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-yellow transition-colors">
                    {cat.name}
                  </h3>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-yellow">
                    <span>Lihat Produk</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        {categories.length > 8 && (
          <div className="mt-7 text-center lg:hidden">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-bold text-brand-yellow transition-colors"
            >
              <span>{expanded ? "Tampilkan Lebih Sedikit" : "Lihat Selengkapnya"}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

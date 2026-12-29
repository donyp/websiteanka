"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Category } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";

export function CategoryGridSection({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="bg-brand-navy text-white py-18 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-yellow mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-yellow" />
              <span>PILIHAN KATEGORI</span>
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
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, idx) => {
            const hiddenOnMobile = !expanded && idx >= 8;
            return (
              <Link
                key={cat.id}
                href={`/catalog?category=${cat.slug}`}
                className={`group rounded-2xl bg-[#32305a] hover:bg-[#4b4880] border border-white/10 hover:border-brand-yellow/70 hover:-translate-y-1.5 hover:shadow-xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between ${
                  hiddenOnMobile ? "hidden lg:flex" : "flex"
                }`}
              >
                <div className="h-32 sm:h-36 w-full flex items-center justify-center mb-4 overflow-hidden">
                  {cat.imageUrl ? (
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/10 group-hover:bg-brand-yellow/15 flex items-center justify-center text-brand-yellow transition-colors">
                      <CategoryIcon name={cat.iconName} className="w-10 h-10" />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-brand-yellow transition-colors">
                    {cat.name}
                  </h3>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-brand-yellow">
                    <span>Lihat Produk</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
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

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artikel",
};

export default async function ArticlesPage() {
  const db = await readDb();
  const activeArticles = db.events.filter((e) => e.active);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Artikel & Wawasan"
        subtitle="Tips memilih peralatan, panduan aplikasi material, dan informasi produk terbaru dari Anka Aksesoris."
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollReveal>
        {activeArticles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            Belum ada artikel yang dipublikasikan.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeArticles.map((art) => (
              <Link
                key={art.id}
                href={`/articles/${art.slug}`}
                className="group rounded-2xl border border-slate-200 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#3d3b6b]">
                        <Calendar className="w-3.5 h-3.5" />
                        {art.dateLabel}
                      </span>
                      {art.period && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                          <BookOpen className="w-3 h-3" />
                          {art.period}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-brand-navy group-hover:opacity-85 transition-opacity">
                      {art.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold text-[#3d3b6b]">
                    <span>Baca Artikel</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        </ScrollReveal>
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

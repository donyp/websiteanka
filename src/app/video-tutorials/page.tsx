import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Video Tutorial",
};

export default async function VideoTutorialsPage() {
  const db = await readDb();
  const activeTutorials = db.tutorials.filter((t) => t.active);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Video Tutorial"
        subtitle="Panduan penggunaan, tips perawatan, dan demonstrasi performa produk kami."
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ScrollReveal>
        {activeTutorials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            Belum ada video tutorial tersedia.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTutorials.map((tut) => (
              <Link
                key={tut.id}
                href={`/video-tutorials/${tut.slug}`}
                className="group rounded-2xl border border-slate-200 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img
                    src={tut.thumbnailUrl}
                    alt={tut.title}
                    className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-brand-yellow text-[#001259] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-md text-white ${
                      tut.platform === "Instagram"
                        ? "bg-pink-600"
                        : tut.platform === "TikTok"
                          ? "bg-slate-900"
                          : "bg-red-600"
                    }`}
                  >
                    {tut.platform}
                  </span>
                  {tut.duration && (
                    <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                      {tut.duration}
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 leading-snug line-clamp-2">
                      {tut.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {tut.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                    <span>Tonton video</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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

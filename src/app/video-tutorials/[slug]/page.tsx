import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const tut = db.tutorials.find((t) => t.slug === slug && t.active);
  return { title: tut ? tut.title : "Video Tutorial" };
}

export default async function VideoTutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const tut = db.tutorials.find((t) => t.slug === slug && t.active);
  if (!tut) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title={tut.title}
        subtitle={`Video Tutorial • ${tut.platform} (${tut.duration})`}
      />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Link
          href="/video-tutorials"
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Video Tutorial</span>
        </Link>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative aspect-video shadow-md">
          <img
            src={tut.thumbnailUrl}
            alt={tut.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <a
              href={tut.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-16 h-16 rounded-full bg-brand-yellow text-[#001259] flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
            >
              <Play className="w-7 h-7 fill-current ml-1" />
            </a>
            <a
              href={tut.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold text-sm px-5 py-2.5 rounded-xl shadow-md hover:bg-slate-100"
            >
              <span>Buka Video di {tut.platform}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Tentang Video Ini
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
            {tut.description}
          </p>
        </div>
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

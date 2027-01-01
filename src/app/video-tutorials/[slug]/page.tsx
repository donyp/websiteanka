import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { VideoEmbedPlayer } from "@/components/public/VideoEmbedPlayer";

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
          className="inline-flex items-center gap-2 text-sm font-bold text-[#3d3b6b] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Video Tutorial</span>
        </Link>

        <VideoEmbedPlayer
          videoUrl={tut.videoUrl}
          title={tut.title}
          platform={tut.platform}
        />

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="font-display text-lg font-bold text-[#3d3b6b]">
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

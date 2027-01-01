import React from "react";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { VideoTutorialsClient } from "@/components/public/VideoTutorialsClient";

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
        <VideoTutorialsClient tutorials={activeTutorials} />
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

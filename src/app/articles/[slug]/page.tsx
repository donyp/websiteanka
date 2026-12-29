import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";

export const dynamic = "force-dynamic";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const art = db.events.find((e) => e.slug === slug && e.active);
  if (!art) notFound();

  const otherArticles = db.events.filter((e) => e.active && e.id !== art.id);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={db.settings} />
      <SubpageBanner title={art.title} subtitle={art.dateLabel} />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#3d3b6b] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5 text-[#3d3b6b]">
            <Calendar className="w-4 h-4" />
            {art.dateLabel}
          </span>
          {art.period && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700">
              <BookOpen className="w-3.5 h-3.5" />
              {art.period}
            </span>
          )}
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <img
            src={art.imageUrl}
            alt={art.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>

        <div className="prose prose-slate max-w-none whitespace-pre-line text-slate-700 leading-relaxed text-sm sm:text-base">
          {art.content}
        </div>

        {otherArticles.length > 0 && (
          <section className="pt-8 border-t border-slate-200">
            <h2 className="font-display text-2xl font-extrabold text-brand-navy mb-5">
              Artikel Lainnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {otherArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/articles/${item.slug}`}
                  className="group rounded-xl border border-slate-200 hover:border-[#3d3b6b] p-5 flex items-center justify-between gap-4 transition-all"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#3d3b6b]">
                      {item.dateLabel}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#3d3b6b] mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#3d3b6b] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

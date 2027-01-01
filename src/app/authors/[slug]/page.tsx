import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ExternalLink, Globe } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const author = db.authors.find((a) => a.slug === slug && a.active);
  return { title: author ? `${author.name} (Penulis)` : "Profil Penulis" };
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const author = db.authors.find((a) => a.slug === slug && a.active);
  if (!author) notFound();

  const authoredArticles = db.events.filter(
    (e) =>
      e.active &&
      (e.status ? e.status === "Published" : true) &&
      (e.authorId === author.id || (!e.authorId && e.departure === author.name))
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title={author.name}
        subtitle={author.roleTitle || "Penulis Artikel"}
      />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#3d3b6b] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>

        {/* Detailed Author Card */}
        <ScrollReveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={author.avatarUrl || "/uploads/anka/anka-logo-dark.png"}
              alt={author.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border border-slate-200 bg-slate-50 shrink-0"
            />
            <div className="space-y-3 flex-1">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy">
                  {author.name}
                </h1>
                {author.roleTitle && (
                  <p className="text-sm font-semibold text-[#3d3b6b]">
                    {author.roleTitle}
                  </p>
                )}
              </div>

              {author.bio && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {author.bio}
                </p>
              )}

              {author.expertise.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {author.expertise.map((exp) => (
                    <span
                      key={exp}
                      className="px-3 py-1 rounded-full bg-amber-100/90 text-[#3d3b6b] text-xs font-bold"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 pt-2">
                {author.socials.instagram && (
                  <a
                    href={author.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                )}
                {author.socials.linkedin && (
                  <a
                    href={author.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {author.socials.website && (
                  <a
                    href={author.socials.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Published Articles by Author */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-brand-navy">
            Artikel oleh {author.name} ({authoredArticles.length})
          </h2>

          {authoredArticles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Penulis ini belum mempublikasikan artikel.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {authoredArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/articles/${art.slug}`}
                  className="group rounded-2xl border border-slate-200 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <span className="absolute bottom-3 left-4 text-[11px] font-extrabold uppercase tracking-wider text-white border-b-2 border-red-500 pb-0.5">
                      {art.period || "ARTIKEL"}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <h3 className="font-display text-lg font-extrabold text-brand-navy group-hover:opacity-85 leading-snug">
                      {art.title}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {art.dateLabel}
                      </span>
                      {art.readTime && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {art.readTime}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

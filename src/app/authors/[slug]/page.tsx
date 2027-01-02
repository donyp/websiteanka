import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Mail,
} from "lucide-react";
import { readDb } from "@/lib/db";
import { slugify } from "@/lib/format";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ScrollReveal } from "@/components/public/ScrollReveal";
import { SocialIconLinks } from "@/components/public/SocialIcons";

export const revalidate = 60;

function findActiveAuthor(
  authors: Awaited<ReturnType<typeof readDb>>["authors"],
  slug: string
) {
  return (
    authors.find((a) => a.active && a.slug === slug) ||
    authors.find((a) => a.active && slugify(a.name) === slug) ||
    null
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const author = findActiveAuthor(db.authors, slug);
  return { title: author ? `${author.name} (Penulis)` : "Profil Penulis" };
}

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const author = findActiveAuthor(db.authors, slug);
  if (!author) {
    if (slug === "tim-teknis-anka") {
      const primary = db.authors.find((a) => a.active);
      if (primary && primary.slug && primary.slug !== slug) {
        redirect(`/authors/${primary.slug}`);
      }
    }
    notFound();
  }
  if (author.slug && author.slug !== slug) {
    redirect(`/authors/${author.slug}`);
  }

  const authoredArticles = db.events.filter(
    (e) =>
      e.active &&
      (e.status ? e.status === "Published" : true) &&
      (e.authorId === author.id || (!e.authorId && e.departure === author.name))
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar settings={db.settings} transparentOnTop />

      {/* Deep Navy Profile Header Band */}
      <section className="relative overflow-hidden bg-[#3d3b6b] text-white pt-26 pb-24 sm:pt-28 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_55%)] pointer-events-none"
        />
        <div className="relative max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/75">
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
            <span>/</span>
            <span className="text-white font-semibold">{author.name}</span>
          </div>

          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Semua Artikel</span>
          </Link>
        </div>
      </section>

      {/* Main Overlapping Content */}
      <main className="relative z-20 -mt-16 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
        {/* Modern Floating Author Profile Card */}
        <ScrollReveal>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-[0_18px_50px_rgba(61,59,107,0.10)] flex flex-col md:flex-row gap-7 md:gap-9 items-start">
            <div className="relative shrink-0">
              <img
                src={author.avatarUrl || "/uploads/anka/anka-logo-dark.png"}
                alt={author.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl object-cover border-4 border-white shadow-lg bg-slate-50"
              />
            </div>

            <div className="flex-1 min-w-0 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  {author.roleTitle && (
                    <span className="inline-block px-3 py-1 rounded-full bg-[#3d3b6b] text-white text-[11px] font-extrabold uppercase tracking-wider">
                      {author.roleTitle}
                    </span>
                  )}
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#3d3b6b] tracking-tight">
                    {author.name}
                  </h1>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#3d3b6b]/[0.05] border border-[#3d3b6b]/15 text-[#3d3b6b]">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-extrabold">
                    {authoredArticles.length} Artikel Dipublikasikan
                  </span>
                </div>
              </div>

              {author.bio && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                  {author.bio}
                </p>
              )}

              {author.expertise.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {author.expertise.map((exp) => (
                    <span
                      key={exp}
                      className="px-3 py-1 rounded-lg border border-[#3d3b6b]/15 bg-[#3d3b6b]/[0.04] text-[#3d3b6b] text-xs font-bold"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <SocialIconLinks links={author.socials} surface="light" />
                {author.email && (
                  <a
                    href={`mailto:${author.email}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#3d3b6b] hover:underline underline-offset-4"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{author.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Published Articles Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#3d3b6b]/70">
                PUBLIKASI TERBARU
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#3d3b6b] mt-0.5">
                Karya Artikel {author.name}
              </h2>
            </div>
          </div>

          {authoredArticles.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
              Penulis ini belum mempublikasikan artikel.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {authoredArticles.map((art, idx) => (
                <ScrollReveal
                  key={art.id}
                  delay={Math.min(idx * 65, 260)}
                  className="flex"
                >
                  <Link
                    href={`/${art.slug}`}
                    className="w-full group rounded-2xl border border-slate-200/80 hover:border-[#3d3b6b]/50 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-[#3d3b6b] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                        {art.period || "Artikel"}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-display text-lg font-extrabold text-[#3d3b6b] group-hover:underline decoration-[#3d3b6b] decoration-2 underline-offset-4 leading-snug line-clamp-2">
                          {art.title}
                        </h3>
                        {art.summary && (
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {art.summary}
                          </p>
                        )}
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{art.dateLabel}</span>
                          </span>
                          {art.readTime && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{art.readTime}</span>
                            </span>
                          )}
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-[#3d3b6b] transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

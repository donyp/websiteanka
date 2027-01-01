import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Package,
  Tag,
} from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { ArticleBody } from "@/components/public/ArticleBody";
import { ParallaxArticleHero } from "@/components/public/ParallaxArticleHero";
import { ArticleShareButtons } from "@/components/public/ArticleShareButtons";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const art = db.events.find((e) => e.slug === slug && e.active);
  return {
    title: art ? art.seoTitle || art.title : "Artikel",
    description: art?.seoDescription || art?.summary,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const publishedArticles = db.events.filter(
    (e) => e.active && (e.status ? e.status === "Published" : true)
  );
  const currentIdx = publishedArticles.findIndex((e) => e.slug === slug);
  if (currentIdx === -1) notFound();

  const art = publishedArticles[currentIdx];
  const prevArticle =
    currentIdx > 0 ? publishedArticles[currentIdx - 1] : undefined;
  const nextArticle =
    currentIdx < publishedArticles.length - 1
      ? publishedArticles[currentIdx + 1]
      : publishedArticles.length > 1
        ? publishedArticles[0]
        : undefined;

  const author = art.authorId
    ? db.authors.find((a) => a.id === art.authorId && a.active)
    : db.authors.find((a) => a.name === art.departure && a.active);

  const otherArticles = publishedArticles.filter((e) => e.id !== art.id);
  const sidebarArticles = otherArticles.slice(0, 4);
  const relatedGridArticles = otherArticles.slice(0, 3);
  const authorMap = new Map(db.authors.map((a) => [a.id, a]));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <Navbar settings={db.settings} transparentOnTop />

      {/* Full-Bleed ANKA Parallax Editorial Hero */}
      <ParallaxArticleHero
        title={art.title}
        category={art.period}
        imageUrl={art.imageUrl}
        dateLabel={art.dateLabel}
        readTime={art.readTime}
        author={
          author
            ? {
                name: author.name,
                slug: author.slug,
                avatarUrl: author.avatarUrl,
              }
            : undefined
        }
        fallbackAuthorName={art.departure || "Tim Teknis ANKA"}
      />

      {/* Overlapping Main Editorial Container */}
      <main className="relative z-20 -mt-8 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT MAIN ARTICLE CARD (8 cols) */}
          <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-[0_14px_45px_rgba(61,59,107,0.07)] p-6 sm:p-10 space-y-8">
            {/* Summary Lead + Top Share Bar */}
            {art.summary && (
              <div className="rounded-2xl bg-[#3d3b6b]/[0.03] border border-[#3d3b6b]/10 p-5 text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                {art.summary}
              </div>
            )}

            <ArticleBody content={art.content} showToc dropCap />

            {/* Tags Row */}
            {art.tags && art.tags.length > 0 && (
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 mr-1">
                  <Tag className="w-3.5 h-3.5 text-[#3d3b6b]" aria-hidden="true" />
                  <span>Topik:</span>
                </span>
                {art.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#3d3b6b]/8 text-[#3d3b6b] text-xs font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Share Bar */}
            <ArticleShareButtons title={art.title} layout="horizontal" />

            {/* ANKA Author Profile Card */}
            {author && (
              <ScrollReveal>
                <div className="rounded-2xl bg-gradient-to-br from-[#3d3b6b]/[0.04] via-white to-[#3d3b6b]/[0.06] border border-[#3d3b6b]/15 p-6 flex flex-col sm:flex-row items-start gap-5">
                  <img
                    src={
                      author.avatarUrl || "/uploads/anka/anka-logo-dark.png"
                    }
                    alt={author.name}
                    className="w-18 h-18 rounded-2xl object-cover border-2 border-white shadow-sm bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <Link
                          href={`/authors/${author.slug}`}
                          className="font-display text-lg font-extrabold text-[#3d3b6b] hover:underline"
                        >
                          {author.name}
                        </Link>
                        {author.roleTitle && (
                          <div className="text-xs font-semibold text-slate-500">
                            {author.roleTitle}
                          </div>
                        )}
                      </div>
                      <Link
                        href={`/authors/${author.slug}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#3d3b6b] text-white border border-[#3d3b6b] hover:bg-white hover:text-[#3d3b6b] text-xs font-bold transition-colors"
                      >
                        <span>Profil Penulis</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    {author.bio && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {author.bio}
                      </p>
                    )}
                    {(author.socials.instagram || author.socials.linkedin) && (
                      <div className="flex items-center gap-3 pt-1 text-xs text-slate-500">
                        {author.socials.instagram && (
                          <a
                            href={author.socials.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#3d3b6b] font-semibold"
                          >
                            Instagram
                          </a>
                        )}
                        {author.socials.linkedin && (
                          <a
                            href={author.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#3d3b6b] font-semibold"
                          >
                            LinkedIn
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Prev / Next Navigation Cards */}
            {(prevArticle || nextArticle) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  {prevArticle && (
                    <Link
                      href={`/articles/${prevArticle.slug}`}
                      className="group flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 hover:border-[#3d3b6b]/30 hover:bg-slate-50/70 transition-all"
                    >
                      <img
                        src={prevArticle.imageUrl}
                        alt={prevArticle.title}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3d3b6b]/70">
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>Artikel Sebelumnya</span>
                        </div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#3d3b6b] line-clamp-2 leading-snug mt-0.5">
                          {prevArticle.title}
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
                <div>
                  {nextArticle && nextArticle.id !== prevArticle?.id && (
                    <Link
                      href={`/articles/${nextArticle.slug}`}
                      className="group flex items-center justify-end text-right gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 hover:border-[#3d3b6b]/30 hover:bg-slate-50/70 transition-all"
                    >
                      <div className="min-w-0">
                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#3d3b6b]/70">
                          <span>Artikel Berikutnya</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-[#3d3b6b] line-clamp-2 leading-snug mt-0.5">
                          {nextArticle.title}
                        </div>
                      </div>
                      <img
                        src={nextArticle.imageUrl}
                        alt={nextArticle.title}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                    </Link>
                  )}
                </div>
              </div>
            )}

            <div>
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#3d3b6b] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Daftar Artikel</span>
              </Link>
            </div>
          </article>

          {/* RIGHT STICKY SIDEBAR (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* ANKA Project Consultation Card */}
            <div className="rounded-3xl bg-[#3d3b6b] text-white p-6 space-y-4 shadow-[0_14px_35px_rgba(61,59,107,0.18)]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#3d3b6b] text-[11px] font-extrabold uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Konsultasi Proyek</span>
              </div>
              <h2 className="font-display text-xl font-extrabold leading-snug">
                Butuh Rekomendasi Aksesoris Konstruksi?
              </h2>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Tim teknis {db.settings.companyShortName} siap membantu memilih
                spesifikasi material terbaik untuk proyek Anda.
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-1">
                <Link
                  href="/catalog"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-[#3d3b6b] text-xs font-extrabold transition-all"
                >
                  <Package className="w-4 h-4" aria-hidden="true" />
                  <span>Jelajahi Katalog Produk</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all"
                >
                  <span>Hubungi Tim Wilayah</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Artikel Lainnya List */}
            {sidebarArticles.length > 0 && (
              <div className="rounded-3xl bg-white border border-slate-200/80 p-6 space-y-4 shadow-xs">
                <h2 className="font-display text-base font-extrabold text-[#3d3b6b] pb-3 border-b border-slate-100">
                  Artikel Lainnya
                </h2>
                <div className="space-y-4">
                  {sidebarArticles.map((item) => (
                    <Link
                      key={item.id}
                      href={`/articles/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="min-w-0 space-y-1">
                        {item.period && (
                          <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#3d3b6b]/70">
                            {item.period}
                          </span>
                        )}
                        <h3 className="text-xs font-bold text-slate-900 group-hover:text-[#3d3b6b] line-clamp-2 leading-snug transition-colors">
                          {item.title}
                        </h3>
                        <div className="text-[11px] text-slate-400">
                          {item.dateLabel}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Compact Social Card */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-6 space-y-3 shadow-xs">
              <h2 className="font-display text-sm font-extrabold text-[#3d3b6b]">
                Kanal Resmi {db.settings.companyShortName}
              </h2>
              <div className="flex flex-wrap gap-2">
                {db.settings.socialLinks.instagram && (
                  <a
                    href={db.settings.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#3d3b6b] text-slate-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {db.settings.socialLinks.youtube && (
                  <a
                    href={db.settings.socialLinks.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#3d3b6b] text-slate-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {db.settings.socialLinks.tiktok && (
                  <a
                    href={db.settings.socialLinks.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#3d3b6b] text-slate-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {db.settings.socialLinks.facebook && (
                  <a
                    href={db.settings.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#3d3b6b] text-slate-700 hover:text-white text-xs font-bold transition-colors"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Related Articles (3-Column ANKA Card Grid) */}
        {relatedGridArticles.length > 0 && (
          <ScrollReveal>
            <section className="pt-4 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-extrabold text-[#3d3b6b]">
                  Baca Juga Artikel Lainnya
                </h2>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#3d3b6b] hover:underline"
                >
                  <span>Semua Artikel</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedGridArticles.map((item) => {
                  const relAuthor = item.authorId
                    ? authorMap.get(item.authorId)
                    : undefined;
                  const relAuthorName =
                    relAuthor?.name || item.departure || "Tim Teknis ANKA";
                  return (
                    <Link
                      key={item.id}
                      href={`/articles/${item.slug}`}
                      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                    >
                      <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white text-[#3d3b6b] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                          {item.period || "Artikel"}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <h3 className="font-display text-base font-extrabold text-slate-900 group-hover:text-[#3d3b6b] transition-colors leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                          <span className="font-semibold text-slate-700">
                            {relAuthorName}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" aria-hidden="true" />
                            {item.dateLabel}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>
        )}
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

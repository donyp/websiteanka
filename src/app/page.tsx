import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  Headphones,
  Layers,
  Package,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { BrandLogoTile } from "@/components/public/BrandMark";
import { HeroCarousel } from "@/components/public/HeroCarousel";
import { CategoryGridSection } from "@/components/public/CategoryGridSection";
import { ScrollReveal } from "@/components/public/ScrollReveal";
import { AnimatedCounter } from "@/components/public/AnimatedCounter";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const db = await readDb();
  const brandTitle = db.settings.siteTitle || "ANKA AKSESORIS";
  return {
    title: {
      absolute: `Beranda - ${brandTitle}`,
    },
  };
}

function HighlightIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "truck":
      return <Truck className="w-5 h-5 text-white shrink-0" />;
    case "headphones":
      return <Headphones className="w-5 h-5 text-white shrink-0" />;
    case "award":
      return <Award className="w-5 h-5 text-white shrink-0" />;
    case "zap":
      return <Zap className="w-5 h-5 text-white shrink-0" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-white shrink-0" />;
  }
}

export default async function HomePage() {
  const db = await readDb();
  const { settings, hero, about } = db;

  const activeBrands = db.brands
    .filter((b) => b.active)
    .sort((a, b) => a.order - b.order);
  const activeCategories = db.categories
    .filter((c) => c.active)
    .sort((a, b) => a.order - b.order);
  const activeProductsCount = db.products.filter((p) => p.active).length;
  const activeCategoriesCount = activeCategories.length;
  const featuredProducts = db.products
    .filter((p) => p.active && p.featured)
    .slice(0, 8);
  const publishedArticles = db.events.filter(
    (e) => e.active && (e.status ? e.status === "Published" : true)
  );
  const activeArticles = publishedArticles.slice(0, 3);

  const catMap = new Map(db.categories.map((c) => [c.id, c]));
  const authorMap = new Map(db.authors.map((a) => [a.id, a]));
  const heroArticleSlides = publishedArticles.slice(0, 5).map((art) => {
    const auth = art.authorId ? authorMap.get(art.authorId) : undefined;
    return {
      id: art.id,
      title: art.title,
      slug: art.slug,
      category: art.period,
      dateLabel: art.dateLabel,
      authorName: auth?.name || art.departure || "Tim Teknis ANKA",
      imageUrl: art.imageUrl,
    };
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={settings} transparentOnTop />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#3d3b6b] text-white pt-18 pb-28 sm:pt-20 sm:pb-36 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left */}
          <div className="lg:col-span-6 space-y-4 lg:pt-2">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.03] uppercase">
              {hero.heading}
            </h1>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              {hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={hero.primaryCtaHref || "/catalog"}
                className="group inline-flex items-center gap-2 bg-white hover:bg-slate-100 hover:-translate-y-0.5 active:translate-y-0 text-[#3d3b6b] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <span>{hero.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondaryCtaHref || "/contact"}
                className="group inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0 border border-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-200"
              >
                <span>{hero.secondaryCtaText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            {/* 3-item Highlight Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#32305a] border border-white/15 rounded-2xl p-4">
              {hero.highlights.map((hl) => (
                <div
                  key={hl.id}
                  className="flex items-start gap-2.5 rounded-xl p-1.5 transition-colors hover:bg-white/5"
                >
                  <div className="p-2 rounded-lg bg-white/10 mt-0.5">
                    <HighlightIcon icon={hl.icon} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-snug">
                      {hl.title}
                    </div>
                    <div className="text-[11px] text-white/75 leading-snug mt-0.5">
                      {hl.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 5 Latest Articles Horizontal Carousel */}
          <div className="lg:col-span-6">
            <HeroCarousel articles={heroArticleSlides} />
          </div>
        </div>

        {/* Curved bottom flowing wave */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-16 sm:h-24"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C240,104 480,-8 720,48 C960,104 1200,8 1440,56 L1440,120 L0,120 Z"
              fill="rgba(255,255,255,0.22)"
            />
            <path
              d="M0,56 C240,118 480,10 720,64 C960,118 1200,22 1440,72 L1440,120 L0,120 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* 2. BRAND KAMI */}
      <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal variant="clip" className="text-center mb-9">
            <div className="inline-flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest text-[#3d3b6b]">
              <span className="w-8 h-[2px] bg-[#3d3b6b]" />
              <span>BRAND KAMI</span>
              <span className="w-8 h-[2px] bg-[#3d3b6b]" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy mt-2">
              Merek Anka Aksesoris
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl mx-auto">
              Menghadirkan berbagai merek aksesoris konstruksi dan material proyek terpercaya untuk kebutuhan bangunan profesional.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
            {activeBrands.map((brand, idx) => (
              <ScrollReveal key={brand.id} delay={Math.min(idx * 50, 300)} variant="zoom">
                <Link
                  href={`/catalog?brand=${brand.slug}`}
                  className="group rounded-xl border border-slate-200/80 hover:border-[#3d3b6b]/50 bg-white hover:-translate-y-1 hover:shadow-lg p-5 flex items-center justify-center min-h-[96px] transition-all duration-300"
                >
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <BrandLogoTile brand={brand} />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / COMPANY PROFILE & QUALITY ASSURANCE */}
      <section className="bg-white py-18 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left */}
          <ScrollReveal variant="left" className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold uppercase tracking-widest text-[#3d3b6b]">
              <span className="w-2 h-2 rounded-full bg-[#3d3b6b]" />
              {about.eyebrow}
            </span>

            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight uppercase">
                {about.heading}
              </h2>
              {about.subheading && (
                <p className="font-display text-2xl sm:text-3xl font-bold italic text-[#4d4a84] mt-0.5">
                  {about.subheading}
                </p>
              )}
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p className="font-bold text-slate-900">{about.leadTitle}</p>
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* 2x2 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {about.features.map((feat) => (
                <div
                  key={feat.id}
                  className="group rounded-xl bg-white border border-slate-200/80 hover:border-[#3d3b6b]/35 hover:-translate-y-0.5 hover:shadow-md p-4 shadow-xs flex items-start gap-3 transition-all duration-200"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#3d3b6b] text-white flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={about.ctaHref || "/contact"}
                className="inline-flex items-center gap-2 bg-brand-navy hover:opacity-95 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-all"
              >
                <span>{about.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right: Stats + Quality Assurance Card */}
          <ScrollReveal variant="right" delay={120} className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  id: "stat-products",
                  count: activeProductsCount,
                  label: "Produk",
                  icon: <Package className="w-5 h-5" />,
                },
                {
                  id: "stat-categories",
                  count: activeCategoriesCount,
                  label: about.stats[1]?.label || "Kategori Aksesoris",
                  icon: <Layers className="w-5 h-5" />,
                },
              ].map((st) => (
                <div
                  key={st.id}
                  className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#3d3b6b]/8 text-[#3d3b6b]">
                    {st.icon}
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-navy">
                    <AnimatedCounter target={st.count} />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-1">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#3d3b6b] text-white p-6 sm:p-7 shadow-lg flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-[#3d3b6b] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {about.qaCard.title}
                </h3>
                <p className="text-sm text-white/85 mt-1.5 leading-relaxed">
                  {about.qaCard.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. PILIHAN KATEGORI */}
      <CategoryGridSection categories={activeCategories} />

      {/* 5. PRODUK PILIHAN */}
      <section className="bg-white py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal variant="clip" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#3d3b6b] mb-2">
                PRODUK UNGGULAN
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Produk Pilihan
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#3d3b6b] hover:underline"
            >
              <span>Lihat semua</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, idx) => {
              const cat = catMap.get(product.categoryId);
              const firstVariant = product.variants[0];
              return (
                <ScrollReveal key={product.id} delay={Math.min(idx * 65, 325)} className="flex">
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="w-full group rounded-2xl border border-slate-200/80 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                  <div className="aspect-[4/3] bg-white p-1 flex items-center justify-center overflow-hidden">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-contain scale-110 transition-transform duration-300 group-hover:scale-115"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1.5 text-slate-300">
                        <Package className="w-10 h-10" aria-hidden="true" />
                        <span className="text-[11px] font-semibold">Belum ada foto</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        {cat && (
                          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#3d3b6b]/8 text-[#3d3b6b]">
                            {cat.name}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-[#3d3b6b] uppercase leading-snug line-clamp-2">
                        {product.name}
                      </h3>
                      {firstVariant && (
                        <div className="mt-2 text-xs text-slate-500">
                          Ukuran:{" "}
                          <strong className="text-slate-700">
                            {firstVariant.sizeLabel}
                          </strong>
                          {product.variants.length > 1 && (
                            <span className="ml-1.5 text-[#3d3b6b] font-semibold">
                              (+{product.variants.length - 1} varian)
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#3d3b6b]">
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ARTIKEL TERBARU */}
      <section className="bg-brand-navy text-white py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal variant="clip" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/75 mb-2">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>ARTIKEL TERBARU</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Artikel
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-bold text-white hover:underline"
            >
              <span>Lihat semua</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeArticles.map((art, idx) => {
              const author = art.authorId ? authorMap.get(art.authorId) : undefined;
              const authorName = author?.name || art.departure || "Tim Teknis ANKA";
              return (
                <ScrollReveal key={art.id} delay={idx * 100} className="flex">
                  <Link
                    href={`/${art.slug}`}
                    className="w-full group rounded-xl bg-transparent border border-white/30 hover:border-white/75 text-white overflow-hidden hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <span className="absolute bottom-3 left-4 text-[11px] font-extrabold uppercase tracking-wider text-white border-b-2 border-white pb-0.5">
                        {art.period || "ARTIKEL"}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-white group-hover:underline decoration-white decoration-2 underline-offset-4 transition-colors leading-snug line-clamp-2">
                        {art.title}
                      </h3>
                      <div className="space-y-1.5 text-xs text-white/75">
                        <div className="flex items-center gap-2">
                          {author?.avatarUrl && (
                            <img
                              src={author.avatarUrl}
                              alt={authorName}
                              className="w-5 h-5 rounded-full object-cover bg-white/90 shrink-0"
                            />
                          )}
                          <span>
                            Oleh{" "}
                            <strong className="font-bold text-white">
                              {authorName}
                            </strong>
                          </span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 text-white/60">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{art.dateLabel}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7 & 8. PRE-FOOTER CTA & FOOTER */}
      <Footer settings={settings} showPreFooter />
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Package,
  Phone,
  X,
} from "lucide-react";
import { Brand, Category, Product } from "@/lib/types";
import { ScrollReveal } from "./ScrollReveal";

export function ProductDetailClient({
  product,
  brand,
  category,
  relatedProducts,
}: {
  product: Product;
  brand?: Brand;
  category?: Category;
  relatedProducts: Product[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const variant = product.variants[selectedIdx] || product.variants[0];

  const galleryImages = useMemo(() => {
    const extra = (product.gallery || []).slice(0, 5);
    const list = [product.imageUrl, ...extra].filter(
      (u): u is string => Boolean(u && u.trim())
    );
    return Array.from(new Set(list));
  }, [product.imageUrl, product.gallery]);

  const safeImgIdx =
    activeImgIdx < galleryImages.length ? activeImgIdx : 0;
  const activeImageUrl = galleryImages[safeImgIdx] || "";

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (galleryImages.length > 1) {
        if (e.key === "ArrowRight") {
          setActiveImgIdx((i) => (i + 1) % galleryImages.length);
        } else if (e.key === "ArrowLeft") {
          setActiveImgIdx(
            (i) => (i - 1 + galleryImages.length) % galleryImages.length
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
        <Link href="/" className="hover:text-brand-navy">
          Beranda
        </Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-brand-navy">
          Katalog
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link
              href={`/catalog?category=${category.slug}`}
              className="hover:text-brand-navy"
            >
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main Product Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image & Gallery */}
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
            <div className="aspect-[4/3] bg-white p-2 flex items-center justify-center relative">
              {activeImageUrl ? (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Perbesar foto ${product.name}`}
                  className="group relative w-full h-full flex items-center justify-center cursor-zoom-in focus:outline-none"
                >
                  <img
                    src={activeImageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain scale-105 transition-transform duration-300 group-hover:scale-110"
                  />
                </button>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 text-slate-300">
                  <Package className="w-12 h-12" aria-hidden="true" />
                  <span className="text-xs font-semibold">Belum ada foto produk</span>
                </div>
              )}
            </div>
          </div>

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {galleryImages.map((imgUrl, idx) => {
                const isSelected = idx === safeImgIdx;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`Lihat foto ${idx + 1}`}
                    className={`aspect-square rounded-xl border bg-white p-1.5 flex items-center justify-center overflow-hidden transition-all ${
                      isSelected
                        ? "border-[#3d3b6b] ring-2 ring-[#3d3b6b]/20 shadow-xs"
                        : "border-slate-200 hover:border-slate-400 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Info & Variant Switcher */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {brand && (
              <Link
                href={`/catalog?brand=${brand.slug}`}
                className="inline-flex items-center hover:opacity-80 transition-opacity"
              >
                {brand.logoUrl ? (
                  <img
                    src={brand.logoUrl}
                    alt={brand.name}
                    className="h-6 w-auto object-contain"
                  />
                ) : (
                  <span className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                    {brand.name}
                  </span>
                )}
              </Link>
            )}
            {category && (
              <Link
                href={`/catalog?category=${category.slug}`}
                className="px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider"
              >
                {category.name}
              </Link>
            )}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy uppercase leading-tight">
            {product.name}
          </h1>

          {/* Interactive Variant Selector */}
          {product.variants.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2.5">
                Ukuran / Varian
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${
                        active
                          ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-blue-500"
                      }`}
                    >
                      {v.sizeLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Variant Metadata Grid */}
          {variant && (
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">
                  Varian
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {variant.sizeLabel}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">
                  UoM
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {variant.uom}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">
                  Isi / Carton
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {variant.cartonQty || "-"}
                </div>
              </div>
            </div>
          )}

          {/* Description & Specs */}
          <div className="space-y-3 pt-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Deskripsi & Spesifikasi
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>
            {product.specs.length > 0 && (
              <ul className="space-y-2 pt-1">
                {product.specs.map((spec, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brand-yellow hover:brightness-95 text-[#001259] font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-sm transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi Kami</span>
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl transition-all"
            >
              <span>Kembali ke Katalog</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <ScrollReveal>
          <section className="pt-6 border-t border-slate-200">
          <h2 className="font-display text-2xl font-extrabold text-brand-navy mb-6">
            Produk Terkait
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((item) => {
              return (
                <Link
                  key={item.id}
                  href={`/catalog/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 hover:border-blue-600 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="aspect-[4/3] bg-white p-1 flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain scale-110 transition-transform duration-300 group-hover:scale-115"
                      />
                    ) : (
                      <Package className="w-9 h-9 text-slate-300" aria-hidden="true" />
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 uppercase line-clamp-2">
                        {item.name}
                      </h3>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          </section>
        </ScrollReveal>
      )}

      {/* Product Image Lightbox Popup */}
      {lightboxOpen && activeImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${product.name}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-lightbox-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/20 flex flex-col items-center gap-3 animate-lightbox-card"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup popup foto"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl bg-slate-50/70 p-4">
              <img
                src={activeImageUrl}
                alt={product.name}
                className="max-h-[70vh] w-auto max-w-full object-contain transition-opacity duration-200"
              />
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImgIdx(
                        (i) =>
                          (i - 1 + galleryImages.length) % galleryImages.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md inline-flex items-center justify-center transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImgIdx((i) => (i + 1) % galleryImages.length)
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md inline-flex items-center justify-center transition-transform hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="text-center space-y-0.5 pt-1">
              <div className="font-display text-base sm:text-lg font-extrabold text-[#3d3b6b] uppercase">
                {product.name}
              </div>
              {variant && (
                <div className="text-xs font-semibold text-slate-500">
                  Varian: {variant.sizeLabel} ({variant.uom})
                  {galleryImages.length > 1
                    ? ` • Foto ${safeImgIdx + 1} dari ${galleryImages.length}`
                    : ""}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

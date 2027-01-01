"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Package, Phone } from "lucide-react";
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
  const variant = product.variants[selectedIdx] || product.variants[0];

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
        {/* Image */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="aspect-[4/3] bg-white p-2 flex items-center justify-center">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-contain scale-105"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-slate-300">
                <Package className="w-12 h-12" aria-hidden="true" />
                <span className="text-xs font-semibold">Belum ada foto produk</span>
              </div>
            )}
          </div>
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
    </div>
  );
}

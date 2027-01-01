"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileDown, Package, Search } from "lucide-react";
import { Brand, Category, PdfCatalogConfig, Product } from "@/lib/types";
import { BrandLogoTile } from "./BrandMark";
import { ScrollReveal } from "./ScrollReveal";

const PAGE_SIZE = 12;

export function CatalogClient({
  products,
  categories,
  brands,
  pdfCatalog,
  initialCategory = "",
  initialBrand = "",
  initialQuery = "",
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  pdfCatalog: PdfCatalogConfig;
  initialCategory?: string;
  initialBrand?: string;
  initialQuery?: string;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSearch(initialQuery);
    setPage(1);
  }, [initialQuery]);

  const catMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );
  const brandMap = useMemo(
    () => new Map(brands.map((b) => [b.id, b])),
    [brands]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCat) {
        const cat = catMap.get(p.categoryId);
        if (!cat || cat.slug !== selectedCat) return false;
      }
      if (selectedBrand) {
        const br = brandMap.get(p.brandId);
        if (!br || br.slug !== selectedBrand) return false;
      }
      if (q) {
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesSize = p.variants.some((v) =>
          v.sizeLabel.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesSize) return false;
      }
      return true;
    });
  }, [products, search, selectedCat, selectedBrand, catMap, brandMap]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFilterChange = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* E-Katalog Heyzine & Download PDF Banner */}
      {pdfCatalog.enabled && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#3d3b6b]">
              E-Katalog &amp; Download PDF
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {pdfCatalog.description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            {/* E-Katalog Heyzine */}
            {(pdfCatalog.ankaUrl?.trim() || pdfCatalog.megaToolsUrl?.trim()) && (
              <div className="flex flex-wrap items-center gap-2.5">
                {pdfCatalog.ankaUrl?.trim() && (
                  <a
                    href={
                      /^https?:\/\//i.test(pdfCatalog.ankaUrl.trim()) ||
                      pdfCatalog.ankaUrl.trim().startsWith("/")
                        ? pdfCatalog.ankaUrl.trim()
                        : `https://${pdfCatalog.ankaUrl.trim()}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#3d3b6b] hover:bg-[#32305a] text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-sm transition-colors"
                  >
                    <span>{pdfCatalog.ankaLabel || "E-Katalog ANKA"}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
                {pdfCatalog.megaToolsUrl?.trim() && (
                  <a
                    href={
                      /^https?:\/\//i.test(pdfCatalog.megaToolsUrl.trim()) ||
                      pdfCatalog.megaToolsUrl.trim().startsWith("/")
                        ? pdfCatalog.megaToolsUrl.trim()
                        : `https://${pdfCatalog.megaToolsUrl.trim()}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#3d3b6b] bg-white hover:bg-[#3d3b6b]/5 text-[#3d3b6b] font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
                  >
                    <span>
                      {pdfCatalog.megaToolsLabel || "E-Katalog Mega Tools"}
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {/* Download PDF */}
            <a
              href={pdfCatalog.fileUrl || "/api/catalog-pdf"}
              target="_blank"
              rel="noopener noreferrer"
              download={pdfCatalog.fileName || undefined}
              className="inline-flex items-center justify-center gap-2 border-[1.5px] border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-[#3d3b6b]/40 text-[#3d3b6b] font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{pdfCatalog.title || "Download PDF"}</span>
              {pdfCatalog.fileSizeLabel && (
                <span className="text-slate-500 font-semibold">
                  ({pdfCatalog.fileSizeLabel})
                </span>
              )}
            </a>
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => handleFilterChange(() => setSearch(e.target.value))}
          placeholder="Cari nama atau ukuran produk..."
          className="w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-xs"
        />
      </div>

      {/* Category Filter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="text-sm font-bold text-slate-800 mb-3">Kategori</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {categories.map((cat) => {
            const active = selectedCat === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  handleFilterChange(() =>
                    setSelectedCat(active ? "" : cat.slug)
                  )
                }
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-center ${
                  active
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleFilterChange(() => setSelectedCat(""))}
            className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-center ${
              selectedCat === ""
                ? "bg-blue-700 text-white shadow-sm"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            Semua
          </button>
        </div>
      </div>

      {/* Brand Filter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-slate-800">Brand</span>
          {selectedBrand && (
            <button
              type="button"
              onClick={() => handleFilterChange(() => setSelectedBrand(""))}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Reset Brand
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {brands.map((brand) => {
            const active = selectedBrand === brand.slug;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() =>
                  handleFilterChange(() =>
                    setSelectedBrand(active ? "" : brand.slug)
                  )
                }
                className={`rounded-xl border p-3 transition-all min-h-[72px] flex items-center justify-center ${
                  active
                    ? "border-blue-700 bg-blue-50/60 ring-2 ring-blue-600/20"
                    : "border-slate-200 hover:border-blue-400 bg-white"
                }`}
              >
                <BrandLogoTile brand={brand} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 pt-1">
        <span>
          Menampilkan <strong className="text-slate-900">{paged.length}</strong>{" "}
          dari <strong className="text-slate-900">{filtered.length}</strong>{" "}
          produk
        </span>
        {(selectedCat || selectedBrand || search) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCat("");
              setSelectedBrand("");
              setSearch("");
              setPage(1);
            }}
            className="text-blue-700 font-semibold hover:underline"
          >
            Reset Semua Filter
          </button>
        )}
      </div>

      {/* Product Grid */}
      <ScrollReveal>
        {paged.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="font-display text-lg font-bold text-slate-700">
            Produk tidak ditemukan
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Coba ubah kata kunci pencarian atau filter kategori/brand.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {paged.map((product) => {
            const cat = catMap.get(product.categoryId);
            const brand = brandMap.get(product.brandId);
            const firstVariant = product.variants[0];
            return (
              <Link
                key={product.id}
                href={`/catalog/${product.slug}`}
                className="group rounded-2xl border border-slate-200 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[4/3] bg-white p-1 flex items-center justify-center overflow-hidden relative">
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
                  {brand &&
                    (brand.logoUrl ? (
                      <img
                        src={brand.logoUrl}
                        alt={brand.name}
                        className="absolute top-3 left-3 h-5 sm:h-6 w-auto object-contain pointer-events-none"
                      />
                    ) : (
                      <span className="absolute top-3 left-3 text-slate-800 text-[10px] font-extrabold uppercase">
                        {brand.name}
                      </span>
                    ))}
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
                    <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 uppercase leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    {firstVariant && (
                      <div className="mt-2 text-xs text-slate-500">
                        Ukuran: <strong className="text-slate-700">{firstVariant.sizeLabel}</strong>
                        {product.variants.length > 1 && (
                          <span className="ml-1.5 text-blue-700 font-semibold">
                            (+{product.variants.length - 1} varian)
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#3d3b6b]">
                    <span>Lihat Detail</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 shrink-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
      </ScrollReveal>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
          >
            Sebelumnya
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-lg text-xs font-bold transition-colors ${
                p === currentPage
                  ? "bg-blue-700 text-white"
                  : "border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  );
}

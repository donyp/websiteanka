"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";

interface SearchProductItem {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  categoryName: string;
}

export function NotFoundSearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [productsCache, setProductsCache] = useState<SearchProductItem[] | null>(
    null
  );
  const wrapperRef = useRef<HTMLDivElement>(null);

  async function ensureProductsLoaded() {
    if (productsCache !== null) return;
    try {
      const res = await fetch("/api/public/products");
      if (!res.ok) return;
      const data = (await res.json()) as { products?: SearchProductItem[] };
      if (Array.isArray(data.products)) {
        setProductsCache(data.products);
      }
    } catch {
      // Abaikan jika gagal mengambil daftar saran
    }
  }

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !productsCache) return [];
    return productsCache
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query, productsCache]);

  const showSuggestions = dropdownOpen && query.trim().length >= 1;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (highlightIdx >= 0 && suggestions[highlightIdx]) {
      setDropdownOpen(false);
      router.push(`/catalog/${suggestions[highlightIdx].slug}`);
      return;
    }
    const trimmed = query.trim();
    setDropdownOpen(false);
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  }

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-stretch rounded-xl border border-[#3d3b6b]/25 bg-white overflow-hidden shadow-xs focus-within:border-[#3d3b6b] focus-within:ring-2 focus-within:ring-[#3d3b6b]/15 transition-all"
      >
        <input
          type="text"
          value={query}
          onFocus={() => {
            setDropdownOpen(true);
            void ensureProductsLoaded();
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setDropdownOpen(true);
            setHighlightIdx(-1);
            void ensureProductsLoaded();
          }}
          onKeyDown={handleKeyDown}
          placeholder="Cari produk: amplas, sealant, dynabolt, cutting wheel..."
          aria-label="Cari produk"
          className="flex-1 min-w-0 bg-transparent px-4 sm:px-5 py-3.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Cari produk"
          className="shrink-0 bg-[#3d3b6b] hover:bg-[#312f58] text-white px-5 sm:px-6 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Search className="w-5 h-5" aria-hidden="true" />
        </button>
      </form>

      {showSuggestions && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-xl bg-white border border-slate-200 shadow-[0_18px_45px_rgba(24,22,52,0.16)] overflow-hidden">
          {productsCache === null ? (
            <div className="px-4 py-3 text-xs text-slate-500">
              Memuat produk...
            </div>
          ) : suggestions.length === 0 ? (
            <div className="px-4 py-3 text-xs text-slate-500">
              Tidak ada produk yang cocok dengan &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
              {suggestions.map((item, idx) => (
                <li key={item.id}>
                  <Link
                    href={`/catalog/${item.slug}`}
                    onClick={() => setDropdownOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                      idx === highlightIdx
                        ? "bg-[#3d3b6b]/8 text-[#3d3b6b]"
                        : "hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200/70 overflow-hidden shrink-0 flex items-center justify-center">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Package className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.categoryName}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

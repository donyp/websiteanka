"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Package, Phone, Search, X } from "lucide-react";
import { LionEmblem } from "./BrandMark";
import { SiteSettings } from "@/lib/types";

interface SearchProductItem {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  categoryName: string;
  brandName: string;
}

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Katalog", href: "/catalog" },
  { label: "Artikel", href: "/articles" },
  { label: "Video Tutorial", href: "/video-tutorials" },
  { label: "Kontak", href: "/contact" },
  { label: "Layanan Pelanggan", href: "/customer-service" },
];

export function Navbar({
  settings,
  transparentOnTop = true,
}: {
  settings: SiteSettings;
  transparentOnTop?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [productsCache, setProductsCache] = useState<SearchProductItem[] | null>(
    null
  );
  const searchBoxRef = useRef<HTMLDivElement>(null);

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

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || !productsCache) return [];
    return productsCache
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [searchQuery, productsCache]);

  const showSuggestions = dropdownOpen && searchQuery.trim().length >= 1;

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (highlightIdx >= 0 && suggestions[highlightIdx]) {
      const picked = suggestions[highlightIdx];
      setDropdownOpen(false);
      setMobileOpen(false);
      router.push(`/catalog/${picked.slug}`);
      return;
    }
    const trimmed = searchQuery.trim();
    setDropdownOpen(false);
    setMobileOpen(false);
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    }
  }

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrolled = () => {
      rafId = null;
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };

    const onClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    updateScrolled();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;
  const hasWhiteLogo = Boolean(settings.logoWhiteUrl);
  const hasDarkLogo = Boolean(settings.logoUrl);

  return (
    <header
      style={{ transform: "translate3d(0, 0, 0)" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ease-out will-change-transform ${
        isTransparent ? "text-white" : "text-slate-800"
      }`}
    >
      {/* Dedicated GPU-composited frosted surface layer (opacity-only transition avoids backdrop-filter pop) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-white/95 backdrop-blur-md border-b border-slate-200/70 shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition-opacity duration-300 ease-out will-change-[opacity] ${
          isTransparent ? "opacity-0" : "opacity-100"
        }`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {hasDarkLogo || hasWhiteLogo ? (
            <span className="grid items-center">
              {hasWhiteLogo && (
                <img
                  src={settings.logoWhiteUrl}
                  alt={settings.companyShortName}
                  className={`col-start-1 row-start-1 h-6 sm:h-7 w-auto object-contain transition-opacity duration-300 ease-out ${
                    isTransparent ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              )}
              {hasDarkLogo && (
                <img
                  src={settings.logoUrl}
                  alt={settings.companyShortName}
                  className={`col-start-1 row-start-1 h-6 sm:h-7 w-auto object-contain transition-opacity duration-300 ease-out ${
                    !isTransparent || !hasWhiteLogo
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />
              )}
            </span>
          ) : (
            <>
              <LionEmblem className="w-9 h-9" />
              <div className="flex items-center gap-2">
                <span
                  className={`font-display font-extrabold text-2xl tracking-tight leading-none ${
                    isTransparent ? "text-white" : "text-brand-navy"
                  }`}
                >
                  {settings.companyShortName}
                </span>
                <span
                  className={`text-[10px] leading-tight font-semibold max-w-[90px] border-l pl-2 ${
                    isTransparent
                      ? "text-blue-100 border-white/30"
                      : "text-slate-600 border-slate-300"
                  }`}
                >
                  {settings.companyFullName}
                </span>
              </div>
            </>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/" || pathname === ""
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`group relative py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? isTransparent
                      ? "text-white font-semibold"
                      : "text-[#3d3b6b] font-semibold"
                    : isTransparent
                      ? "text-white/85 hover:text-white"
                      : "text-slate-600 hover:text-[#3d3b6b]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 bottom-0 h-[2.5px] rounded-full transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  } ${isTransparent ? "bg-white" : "bg-[#3d3b6b]"}`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {/* Modern Stroke Searchbar + Animated Autocomplete */}
          <div ref={searchBoxRef} className="relative">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className={`group flex items-center gap-2 rounded-lg border-[1.5px] bg-transparent px-3.5 py-2 w-44 xl:w-56 transition-all duration-200 ${
                isTransparent
                  ? "border-white text-white focus-within:ring-2 focus-within:ring-white/30"
                  : "border-[#3d3b6b] text-[#3d3b6b] focus-within:ring-2 focus-within:ring-[#3d3b6b]/20"
              }`}
            >
              <Search
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isTransparent ? "text-white" : "text-[#3d3b6b]"
                }`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => {
                  setDropdownOpen(true);
                  void ensureProductsLoaded();
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightIdx(-1);
                  setDropdownOpen(true);
                  void ensureProductsLoaded();
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Cari produk..."
                aria-label="Cari produk"
                aria-expanded={showSuggestions}
                className={`w-full bg-transparent text-xs sm:text-sm font-medium focus:outline-none ${
                  isTransparent
                    ? "text-white placeholder:text-white"
                    : "text-[#3d3b6b] placeholder:text-[#3d3b6b]"
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setHighlightIdx(-1);
                  }}
                  aria-label="Hapus pencarian"
                  className={`p-0.5 rounded-md transition-opacity hover:opacity-75 ${
                    isTransparent ? "text-white" : "text-[#3d3b6b]"
                  }`}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </form>

            {showSuggestions && (
              <div className="absolute right-0 top-full mt-2 w-80 rounded-xl bg-white border border-[#3d3b6b]/20 shadow-2xl overflow-hidden z-50 animate-dropdown-in">
                {productsCache === null ? (
                  <div className="px-4 py-3 text-xs text-slate-500">
                    Memuat produk...
                  </div>
                ) : suggestions.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-slate-500">
                    Produk &ldquo;{searchQuery.trim()}&rdquo; tidak ditemukan.
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                      {suggestions.map((item, idx) => (
                        <Link
                          key={item.id}
                          href={`/catalog/${item.slug}`}
                          onClick={() => setDropdownOpen(false)}
                          className={`flex items-center gap-3 px-3.5 py-2.5 transition-colors ${
                            idx === highlightIdx
                              ? "bg-[#3d3b6b]/10"
                              : "hover:bg-[#3d3b6b]/5"
                          }`}
                        >
                          <div className="w-10 h-10 rounded-lg border border-slate-200 bg-white p-1 flex items-center justify-center shrink-0">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <Package
                                className="w-5 h-5 text-slate-300"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-[#3d3b6b] uppercase truncate">
                              {item.name}
                            </div>
                            {item.categoryName && (
                              <div className="text-[11px] text-slate-500 truncate">
                                {item.categoryName}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/catalog?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center justify-between px-3.5 py-2.5 bg-[#3d3b6b] text-white text-xs font-bold hover:bg-[#32305a] transition-colors"
                    >
                      <span>Lihat semua hasil</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 font-bold text-sm px-4 xl:px-5 py-2 rounded-lg border-[1.5px] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap ${
              isTransparent
                ? "border-white bg-white text-[#3d3b6b] shadow-sm hover:bg-slate-100 hover:shadow-md"
                : "border-[#3d3b6b] bg-transparent text-[#3d3b6b] hover:bg-[#3d3b6b] hover:text-white"
            }`}
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Hubungi Kami</span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            isTransparent
              ? "text-white hover:bg-white/10"
              : "text-slate-700 hover:bg-slate-100"
          }`}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-slate-800 border-t border-slate-100 shadow-lg px-4 py-4 space-y-2">
          <div className="relative">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="flex items-center gap-2 rounded-lg border-[1.5px] border-[#3d3b6b] bg-transparent px-3.5 py-2 focus-within:ring-2 focus-within:ring-[#3d3b6b]/20 transition-all"
            >
              <Search className="w-4 h-4 text-[#3d3b6b] shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => {
                  setDropdownOpen(true);
                  void ensureProductsLoaded();
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHighlightIdx(-1);
                  setDropdownOpen(true);
                  void ensureProductsLoaded();
                }}
                placeholder="Cari produk..."
                aria-label="Cari produk"
                className="w-full bg-transparent text-sm font-medium text-[#3d3b6b] placeholder:text-[#3d3b6b] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="p-0.5 text-[#3d3b6b]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </form>

            {showSuggestions && (
              <div className="mt-1.5 rounded-xl bg-white border border-[#3d3b6b]/20 shadow-lg overflow-hidden animate-dropdown-in">
                {productsCache === null ? (
                  <div className="px-4 py-3 text-xs text-slate-500">
                    Memuat produk...
                  </div>
                ) : suggestions.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-slate-500">
                    Produk &ldquo;{searchQuery.trim()}&rdquo; tidak ditemukan.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                    {suggestions.map((item) => (
                      <Link
                        key={item.id}
                        href={`/catalog/${item.slug}`}
                        onClick={() => {
                          setDropdownOpen(false);
                          setMobileOpen(false);
                        }}
                        className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#3d3b6b]/5 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg border border-slate-200 bg-white p-1 flex items-center justify-center shrink-0">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Package className="w-4 h-4 text-slate-300" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#3d3b6b] uppercase truncate">
                            {item.name}
                          </div>
                          {item.categoryName && (
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.categoryName}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? "bg-slate-100 text-brand-navy font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#3d3b6b] text-white font-bold text-sm px-5 py-3 rounded-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi Kami</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Phone, Search, X } from "lucide-react";
import { LionEmblem } from "./BrandMark";
import { SiteSettings } from "@/lib/types";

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

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileOpen(false);
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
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
      if (e.key === "Escape") setMobileOpen(false);
    };

    updateScrolled();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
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
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full after:transition-all after:duration-300 ${
                  active
                    ? isTransparent
                      ? "text-white font-semibold after:w-full after:bg-white"
                      : "text-[#3d3b6b] font-semibold after:w-full after:bg-[#3d3b6b]"
                    : isTransparent
                      ? "text-white/85 hover:text-white after:w-0 hover:after:w-full after:bg-white"
                      : "text-slate-600 hover:text-[#3d3b6b] after:w-0 hover:after:w-full after:bg-[#3d3b6b]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {/* Modern Stroke Searchbar */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className={`group flex items-center gap-2 rounded-lg border-[1.5px] bg-transparent px-3.5 py-2 w-44 xl:w-56 transition-all duration-200 ${
              isTransparent
                ? "border-white/60 text-white hover:border-white focus-within:border-white focus-within:ring-2 focus-within:ring-white/25"
                : "border-[#3d3b6b]/45 text-[#3d3b6b] hover:border-[#3d3b6b] focus-within:border-[#3d3b6b] focus-within:ring-2 focus-within:ring-[#3d3b6b]/15"
            }`}
          >
            <Search
              className={`w-4 h-4 shrink-0 transition-colors ${
                isTransparent
                  ? "text-white/80 group-focus-within:text-white"
                  : "text-[#3d3b6b]/65 group-focus-within:text-[#3d3b6b]"
              }`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..."
              aria-label="Cari produk"
              className={`w-full bg-transparent text-xs sm:text-sm font-medium focus:outline-none ${
                isTransparent
                  ? "text-white placeholder:text-white/75"
                  : "text-[#3d3b6b] placeholder:text-[#3d3b6b]/55"
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className={`p-0.5 rounded-md transition-colors ${
                  isTransparent
                    ? "text-white/75 hover:text-white"
                    : "text-[#3d3b6b]/60 hover:text-[#3d3b6b]"
                }`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </form>

          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 font-bold text-sm px-4 xl:px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap ${
              isTransparent
                ? "bg-white text-[#3d3b6b] hover:bg-slate-100"
                : "bg-[#3d3b6b] text-white hover:bg-[#32305a]"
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
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="flex items-center gap-2 rounded-lg border-[1.5px] border-[#3d3b6b]/30 bg-transparent px-3.5 py-2 focus-within:border-[#3d3b6b] focus-within:ring-2 focus-within:ring-[#3d3b6b]/15 transition-all"
          >
            <Search className="w-4 h-4 text-[#3d3b6b]/60 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk..."
              aria-label="Cari produk"
              className="w-full bg-transparent text-sm font-medium text-[#3d3b6b] placeholder:text-[#3d3b6b]/45 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="p-0.5 text-[#3d3b6b]/55 hover:text-[#3d3b6b]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </form>
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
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

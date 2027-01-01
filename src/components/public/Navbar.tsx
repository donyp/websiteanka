"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:rounded-full after:transition-all after:duration-300 ${
                  active
                    ? isTransparent
                      ? "text-brand-yellow font-semibold after:w-full after:bg-brand-yellow"
                      : "text-brand-navy font-semibold after:w-full after:bg-brand-navy"
                    : isTransparent
                      ? "text-white/90 hover:text-brand-yellow after:w-0 hover:after:w-full after:bg-brand-yellow"
                      : "text-slate-600 hover:text-brand-navy after:w-0 hover:after:w-full after:bg-brand-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-yellow hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 text-[#3d3b6b] font-bold text-sm px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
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
        <div className="lg:hidden bg-white text-slate-800 border-t border-slate-100 shadow-lg px-4 py-4 space-y-1">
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
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-yellow text-[#3d3b6b] font-bold text-sm px-5 py-3 rounded-lg"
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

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
  transparentOnTop = false,
}: {
  settings: SiteSettings;
  transparentOnTop?: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;
  const activeLogo = isTransparent
    ? settings.logoWhiteUrl || settings.logoUrl
    : settings.logoUrl;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,color] duration-300 ease-in-out ${
        isTransparent
          ? "bg-[#3d3b6b]/0 text-white shadow-none"
          : "bg-white/95 backdrop-blur-md text-slate-800 shadow-[0_6px_24px_rgba(15,23,42,0.08)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {activeLogo ? (
            <img
              src={activeLogo}
              alt={settings.companyShortName}
              className="h-6 sm:h-7 w-auto object-contain"
            />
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

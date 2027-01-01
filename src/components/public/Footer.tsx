import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteSettings } from "@/lib/types";
import { LionEmblem } from "./BrandMark";
import { ScrollReveal } from "./ScrollReveal";

export function Footer({
  settings,
  showPreFooter = true,
}: {
  settings: SiteSettings;
  showPreFooter?: boolean;
}) {
  const footerLogo = settings.logoWhiteUrl || settings.logoUrl;

  return (
    <div className="mt-auto">
      {showPreFooter && (
        <section className="bg-brand-yellow py-14 px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#3d3b6b] tracking-tight">
                {settings.ctaBannerTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#3d3b6b]/85 font-medium">
                {settings.ctaBannerSubtitle}
              </p>
            </div>
            <Link
              href={settings.ctaBannerButtonHref || "/contact"}
              className="group inline-flex items-center gap-2 bg-brand-navy hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 shrink-0"
            >
              <span>{settings.ctaBannerButtonText}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </section>
      )}

      <footer className="bg-brand-navy text-white pt-14 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/15">
          {/* Col 1: Brand Summary */}
          <div>
            <div className="flex items-center gap-2.5">
              {footerLogo ? (
                <img
                  src={footerLogo}
                  alt={settings.companyShortName}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              ) : (
                <>
                  <LionEmblem className="w-9 h-9" />
                  <div className="flex items-center gap-2">
                    <span className="font-display font-extrabold text-2xl tracking-tight">
                      {settings.companyShortName}
                    </span>
                    <span className="text-[10px] leading-tight text-white/75 border-l border-white/25 pl-2 max-w-[96px]">
                      {settings.companyFullName}
                    </span>
                  </div>
                </>
              )}
            </div>
            <p className="mt-4 text-sm text-white/80 leading-relaxed max-w-sm">
              {settings.footerDescription}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-4">
              NAVIGASI
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog"
                  className="hover:text-white transition-colors"
                >
                  Katalog
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="hover:text-white transition-colors"
                >
                  Artikel
                </Link>
              </li>
              <li>
                <Link
                  href="/video-tutorials"
                  className="hover:text-white transition-colors"
                >
                  Video Tutorial
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Kontak
                </Link>
              </li>
              <li>
                <Link
                  href="/customer-service"
                  className="hover:text-white transition-colors"
                >
                  Layanan Pelanggan
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Social */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-4">
              HUBUNGI KAMI
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85 mb-6">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Lihat Kontak Wilayah
                </Link>
              </li>
              <li>
                <Link
                  href="/customer-service"
                  className="hover:text-white transition-colors"
                >
                  Kirim Aduan
                </Link>
              </li>
            </ul>

            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-yellow mb-3">
              IKUTI KAMI
            </h3>
            <div className="flex flex-wrap gap-2">
              {settings.socialLinks.facebook && (
                <a
                  href={settings.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-brand-yellow hover:text-[#3d3b6b] hover:-translate-y-0.5 text-xs font-semibold transition-all duration-200"
                >
                  Facebook
                </a>
              )}
              {settings.socialLinks.instagram && (
                <a
                  href={settings.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-brand-yellow hover:text-[#3d3b6b] hover:-translate-y-0.5 text-xs font-semibold transition-all duration-200"
                >
                  Instagram
                </a>
              )}
              {settings.socialLinks.youtube && (
                <a
                  href={settings.socialLinks.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-brand-yellow hover:text-[#3d3b6b] hover:-translate-y-0.5 text-xs font-semibold transition-all duration-200"
                >
                  YouTube
                </a>
              )}
              {settings.socialLinks.tiktok && (
                <a
                  href={settings.socialLinks.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-brand-yellow hover:text-[#3d3b6b] hover:-translate-y-0.5 text-xs font-semibold transition-all duration-200"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 text-center sm:text-left text-xs text-white/70">
          <p>{settings.copyrightText}</p>
        </div>
      </footer>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteSettings } from "@/lib/types";
import { LionEmblem } from "./BrandMark";
import { ScrollReveal } from "./ScrollReveal";
import { SocialIconLinks } from "./SocialIcons";

function FooterNavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-block py-0.5 hover:text-white transition-colors"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="absolute left-0 bottom-0 h-[1px] w-0 group-hover:w-full rounded-full bg-white transition-all duration-300"
      />
    </Link>
  );
}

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
        <section className="bg-[#f4f4fa] border-t border-[#3d3b6b]/10 py-14 px-4 sm:px-6 lg:px-8">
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
              className="group inline-flex items-center gap-2 bg-[#3d3b6b] hover:bg-[#32305a] hover:-translate-y-0.5 active:translate-y-0 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 shrink-0"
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
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              NAVIGASI
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <FooterNavLink href="/" label="Beranda" />
              </li>
              <li>
                <FooterNavLink href="/catalog" label="Katalog" />
              </li>
              <li>
                <FooterNavLink href="/articles" label="Artikel" />
              </li>
              <li>
                <FooterNavLink href="/video-tutorials" label="Video Tutorial" />
              </li>
              <li>
                <FooterNavLink href="/contact" label="Kontak" />
              </li>
              <li>
                <FooterNavLink
                  href="/customer-service"
                  label="Layanan Pelanggan"
                />
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Social */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              HUBUNGI KAMI
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85 mb-6">
              <li>
                <FooterNavLink href="/contact" label="Lihat Kontak Wilayah" />
              </li>
              <li>
                <FooterNavLink href="/customer-service" label="Kirim Aduan" />
              </li>
            </ul>

            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-3">
              IKUTI KAMI
            </h3>
            <SocialIconLinks links={settings.socialLinks} surface="dark" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 text-center sm:text-left text-xs text-white/70">
          <p>{settings.copyrightText}</p>
        </div>
      </footer>
    </div>
  );
}

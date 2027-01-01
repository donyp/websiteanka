import type { Metadata } from "next";
import {
  Barlow,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Inter,
  Sora,
  DM_Sans,
  Outfit,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { readDb } from "@/lib/db";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-outfit",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

export async function generateMetadata(): Promise<Metadata> {
  const db = await readDb();
  const brandTitle = db.settings.siteTitle || "ANKA AKSESORIS";
  return {
    title: {
      default: `Beranda - ${brandTitle}`,
      template: `%s - ${brandTitle}`,
    },
    description: db.settings.siteDescription,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const db = await readDb();
  const fontPreset = db.settings.fontPreset || "barlow-jakarta";

  const fontVars = [
    barlow.variable,
    plusJakarta.variable,
    spaceGrotesk.variable,
    inter.variable,
    sora.variable,
    dmSans.variable,
    outfit.variable,
    manrope.variable,
  ].join(" ");

  return (
    <html
      lang="id"
      data-font-preset={fontPreset}
      className={`${fontVars} h-full antialiased scroll-smooth`}
      style={
        {
          "--brand-navy": db.settings.primaryNavy || "#3d3b6b",
          "--brand-yellow": db.settings.accentYellow || "#FFD400",
        } as React.CSSProperties
      }
    >
      <body className="min-h-full flex flex-col bg-white text-slate-800">
        {children}
      </body>
    </html>
  );
}

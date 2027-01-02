import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { NotFoundSearchBox } from "@/components/public/NotFoundSearchBox";

export const metadata: Metadata = {
  title: "Page not found",
};

export default async function NotFound() {
  const db = await readDb();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={db.settings} transparentOnTop={false} />

      <main className="relative flex-1 pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:flex items-center justify-end max-w-6xl mx-auto absolute inset-x-0 top-24 pr-8"
        >
          <span className="animate-nf-float font-display text-[130px] lg:text-[170px] font-extrabold leading-none tracking-tighter text-[#3d3b6b]/[0.05]">
            404
          </span>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-nf-rise flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6"
          >
            <Link
              href="/"
              className="hover:text-[#3d3b6b] transition-colors"
            >
              Beranda
            </Link>
            <span aria-hidden="true">&raquo;</span>
            <span className="font-bold text-slate-800">
              Error 404: Page not found
            </span>
          </div>

          <h1 className="font-display text-[#3d3b6b] tracking-tight">
            <span
              style={{ animationDelay: "90ms" }}
              className="animate-nf-rise block text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.05] text-[#8b1e24]"
            >
              Ups!
            </span>
            <span
              style={{ animationDelay: "180ms" }}
              className="animate-nf-rise block mt-1.5 text-2xl sm:text-3xl lg:text-[38px] font-extrabold leading-[1.15]"
            >
              Laman tersebut tak bisa ditemukan.
            </span>
          </h1>

          <p
            style={{ animationDelay: "270ms" }}
            className="animate-nf-rise mt-3.5 text-sm sm:text-base text-slate-600"
          >
            Sepertinya tidak ada yang bisa ditemukan di sini. Coba pencarian
            saja?
          </p>

          <div
            style={{ animationDelay: "360ms" }}
            className="animate-nf-rise mt-7"
          >
            <NotFoundSearchBox />
          </div>
        </div>
      </main>

      <Footer settings={db.settings} />
    </div>
  );
}

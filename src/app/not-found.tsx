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

      <main className="flex-1 pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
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

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#3d3b6b] tracking-tight leading-tight">
            Ups! Laman tersebut tak bisa ditemukan.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Sepertinya tidak ada yang bisa ditemukan di sini. Coba pencarian
            saja?
          </p>

          <div className="mt-7">
            <NotFoundSearchBox />
          </div>
        </div>
      </main>

      <Footer settings={db.settings} />
    </div>
  );
}

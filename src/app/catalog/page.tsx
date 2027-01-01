import React from "react";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { CatalogClient } from "@/components/public/CatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; brand?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const db = await readDb();

  const activeProducts = db.products.filter((p) => p.active);
  const activeCategories = db.categories
    .filter((c) => c.active)
    .sort((a, b) => a.order - b.order);
  const activeBrands = db.brands
    .filter((b) => b.active)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Product Catalog"
        subtitle="Jelajahi produk kami."
      />
      <main className="flex-1">
        <CatalogClient
          products={activeProducts}
          categories={activeCategories}
          brands={activeBrands}
          pdfCatalog={db.settings.pdfCatalog}
          initialCategory={sp.category || ""}
          initialBrand={sp.brand || ""}
          initialQuery={sp.q || ""}
        />
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

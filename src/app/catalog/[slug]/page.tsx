import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { ProductDetailClient } from "@/components/public/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug && p.active);
  return { title: product ? product.name : "Detail Produk" };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug && p.active);

  if (!product) {
    notFound();
  }

  const brand = db.brands.find((b) => b.id === product.brandId);
  const category = db.categories.find((c) => c.id === product.categoryId);
  const related = db.products
    .filter(
      (p) =>
        p.active &&
        p.id !== product.id &&
        (p.categoryId === product.categoryId || p.brandId === product.brandId)
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Detail Produk"
        subtitle={category ? `${category.name} (${brand?.name || ""})` : "Spesifikasi & Daftar Harga"}
      />
      <main className="flex-1">
        <ProductDetailClient
          product={product}
          brand={brand}
          category={category}
          relatedProducts={related}
        />
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

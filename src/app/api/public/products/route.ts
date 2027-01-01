import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await readDb();
  const catMap = new Map(db.categories.map((c) => [c.id, c.name]));
  const brandMap = new Map(db.brands.map((b) => [b.id, b.name]));

  const items = db.products
    .filter((p) => p.active)
    .map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      imageUrl: p.imageUrl,
      categoryName: catMap.get(p.categoryId) || "",
      brandName: brandMap.get(p.brandId) || "",
    }));

  return NextResponse.json({ products: items });
}

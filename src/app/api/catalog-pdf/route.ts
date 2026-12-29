import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function GET() {
  const db = readDb();
  const title = db.settings.pdfCatalog.title || "CATALOG PRICELIST";
  const lines = [
    `${db.settings.companyFullName} - ${db.settings.siteTitle}`,
    title,
    `Updated: ${db.settings.pdfCatalog.updatedLabel}`,
    "------------------------------------------------------------",
    ...db.products
      .filter((p) => p.active)
      .slice(0, 25)
      .flatMap((p) =>
        p.variants.map(
          (v) =>
            `${p.name.slice(0, 48)} (${v.sizeLabel}) | Rp${v.price.toLocaleString("id-ID")} / ${v.uom}`
        )
      ),
  ];

  // Minimal valid PDF 1.4 document with catalog text
  const escaped = lines
    .map((l, idx) => {
      const safe = l.replace(/[()\\]/g, "\\$&");
      return idx === 0
        ? `(${safe}) Tj`
        : `0 -16 Td (${safe}) Tj`;
    })
    .join("\n");

  const streamContent = `BT\n/F1 10 Tf\n40 770 Td\n${escaped}\nET`;
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamContent, "utf-8")} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf-8"));
    pdf += obj + "\n";
  }
  const xrefPos = Buffer.byteLength(pdf, "utf-8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${db.settings.pdfCatalog.fileName || "catalog-pricelist.pdf"}"`,
    },
  });
}

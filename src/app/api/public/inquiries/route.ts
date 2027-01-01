import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { updateDb } from "@/lib/db";
import { generateId } from "@/lib/format";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = String(formData.get("name") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const file = formData.get("attachment") as File | null;

    if (!name || !category || !message) {
      return NextResponse.json(
        { error: "Nama, kategori aduan, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    let attachmentUrl = "";
    let attachmentName = "";

    if (file && file.size > 0) {
      if (file.size > 4 * 1024 * 1024) {
        return NextResponse.json(
          { error: "Ukuran lampiran maksimal 4 MB." },
          { status: 400 }
        );
      }
      const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "application/pdf",
      ];
      if (!allowed.includes(file.type)) {
        return NextResponse.json(
          { error: "Format lampiran harus JPG, PNG, WEBP, atau PDF." },
          { status: 400 }
        );
      }

      const uploadDir = path.join(process.cwd(), "public", "uploads", "inquiries");
      fs.mkdirSync(uploadDir, { recursive: true });
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const fileName = `${Date.now()}-${safeName}`;
      const buffer = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(path.join(uploadDir, fileName), buffer);
      attachmentUrl = `/api/uploads/inquiries/${fileName}`;
      attachmentName = file.name;
    }

    const inquiry = {
      id: generateId("inq"),
      name,
      whatsapp,
      email,
      category,
      message,
      attachmentUrl,
      attachmentName,
      status: "Baru" as const,
      adminNote: "",
      createdAt: new Date().toISOString(),
    };

    await updateDb((db) => {
      db.inquiries.unshift(inquiry);
    });

    return NextResponse.json({ ok: true, inquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim aduan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}

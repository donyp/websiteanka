import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "general").replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

    if (!file || file.size === 0) {
      return NextResponse.json(
        { error: "File tidak ditemukan." },
        { status: 400 }
      );
    }

    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 25 MB." },
        { status: 400 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    fs.mkdirSync(uploadDir, { recursive: true });
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(uploadDir, fileName), buffer);

    const sizeMb = file.size / (1024 * 1024);
    const sizeLabel =
      sizeMb >= 1
        ? `${sizeMb.toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    return NextResponse.json({
      ok: true,
      url: `/uploads/${folder}/${fileName}`,
      fileName: file.name,
      sizeLabel,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengunggah file." },
      { status: 500 }
    );
  }
}

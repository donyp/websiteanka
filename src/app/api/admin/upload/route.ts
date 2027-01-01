import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import {
  getSupabaseAdmin,
  isSupabaseConfigured,
  SUPABASE_UPLOADS_BUCKET,
} from "@/lib/supabase";
import { maybeApplyWatermark } from "@/lib/watermark";

export async function POST(req: NextRequest) {
  const session = await getSession();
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

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;
    const rawBuffer = Buffer.from(await file.arrayBuffer());
    const processed = await maybeApplyWatermark({
      buffer: rawBuffer,
      folder,
      mimeType: file.type || "application/octet-stream",
    });
    const buffer = processed.buffer;
    const contentType = processed.mimeType;

    const sizeMb = buffer.length / (1024 * 1024);
    const sizeLabel =
      sizeMb >= 1
        ? `${sizeMb.toFixed(1)} MB`
        : `${Math.max(1, Math.round(buffer.length / 1024))} KB`;

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin();
      const storagePath = `${folder}/${fileName}`;

      // Pastikan bucket publik tersedia
      const { error: bucketErr } = await supabase.storage.createBucket(
        SUPABASE_UPLOADS_BUCKET,
        { public: true }
      );
      if (
        bucketErr &&
        !bucketErr.message.toLowerCase().includes("already exists")
      ) {
        return NextResponse.json(
          { error: `Gagal menyiapkan bucket Supabase: ${bucketErr.message}` },
          { status: 500 }
        );
      }

      const { error: uploadErr } = await supabase.storage
        .from(SUPABASE_UPLOADS_BUCKET)
        .upload(storagePath, buffer, {
          contentType,
          upsert: false,
        });

      if (uploadErr) {
        return NextResponse.json(
          { error: `Gagal upload ke Supabase Storage: ${uploadErr.message}` },
          { status: 500 }
        );
      }

      const { data: pub } = supabase.storage
        .from(SUPABASE_UPLOADS_BUCKET)
        .getPublicUrl(storagePath);

      return NextResponse.json({
        ok: true,
        url: pub.publicUrl,
        fileName: file.name,
        sizeLabel,
      });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${folder}/${fileName}`,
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

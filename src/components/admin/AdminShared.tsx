"use client";

import React, { useState } from "react";
import { Save, UploadCloud } from "lucide-react";

export function SectionHeader({
  title,
  description,
  onSave,
  saving,
  action,
}: {
  title: string;
  description: string;
  onSave?: () => void;
  saving?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
      <div>
        <h2 className="font-display text-2xl font-extrabold text-brand-navy">
          {title}
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">{description}</p>
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        {action}
        {onSave && (
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-[#04218a] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-sm disabled:opacity-50 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
          </button>
        )}
      </div>
    </div>
  );
}

const MAX_VERCEL_SAFE_BYTES = 3.5 * 1024 * 1024;

async function prepareImageForUpload(file: File): Promise<File> {
  const isRasterImage = ["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(
    file.type.toLowerCase()
  );
  if (!isRasterImage || file.size <= MAX_VERCEL_SAFE_BYTES) {
    return file;
  }

  try {
    const imgUrl = URL.createObjectURL(file);
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = imgUrl;
    });
    URL.revokeObjectURL(imgUrl);

    const maxDim = 1600;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, w, h);

    const targetMime =
      file.type.toLowerCase() === "image/jpeg" || file.type.toLowerCase() === "image/jpg"
        ? "image/jpeg"
        : "image/png";

    let blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, targetMime, 0.9)
    );

    if (blob && blob.size > MAX_VERCEL_SAFE_BYTES) {
      blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/webp", 0.9)
      );
      if (blob) {
        const baseName = file.name.replace(/\.[^.]+$/, "");
        return new File([blob], `${baseName}.webp`, { type: "image/webp" });
      }
    }

    if (blob) {
      return new File([blob], file.name, { type: targetMime });
    }
    return file;
  } catch {
    return file;
  }
}

async function uploadSingleFile(
  rawFile: File,
  folder: string
): Promise<{
  ok: boolean;
  url?: string;
  fileName?: string;
  sizeLabel?: string;
  error?: string;
}> {
  const file = await prepareImageForUpload(rawFile);
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: fd,
  });

  const text = await res.text();
  let json: {
    ok?: boolean;
    url?: string;
    fileName?: string;
    sizeLabel?: string;
    error?: string;
  } = {};
  try {
    json = JSON.parse(text);
  } catch {
    // Non-JSON response (mis. 413 Request Entity Too Large dari Vercel)
  }

  if (res.ok && json.url) {
    return {
      ok: true,
      url: json.url,
      fileName: json.fileName,
      sizeLabel: json.sizeLabel,
    };
  }

  return {
    ok: false,
    error:
      json.error ||
      (res.status === 413
        ? "Ukuran file terlalu besar untuk server (maks ~4 MB). Coba kompres atau perkecil resolusi gambar."
        : `Upload gagal (HTTP ${res.status}).`),
  };
}

export function FileUploadInput({
  label,
  value,
  onChange,
  folder = "general",
  accept = "image/*",
  onUploadedMeta,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  accept?: string;
  onUploadedMeta?: (meta: { fileName: string; sizeLabel: string }) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;
    setUploading(true);
    setErrorMsg("");
    try {
      const result = await uploadSingleFile(rawFile, folder);
      if (result.ok && result.url) {
        onChange(result.url);
        if (onUploadedMeta && result.fileName && result.sizeLabel) {
          onUploadedMeta({
            fileName: result.fileName,
            sizeLabel: result.sizeLabel,
          });
        }
      } else {
        setErrorMsg(result.error || "Upload gagal.");
      }
    } catch {
      setErrorMsg("Gagal terhubung ke server saat mengunggah file.");
    } finally {
      e.target.value = "";
      setUploading(false);
    }
  }

  const showPreview =
    Boolean(value) && accept.includes("image") && !value.toLowerCase().endsWith(".pdf");

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-slate-700">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... atau URL"
          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
          <UploadCloud className="w-4 h-4 text-blue-700" />
          <span>{uploading ? "Uploading..." : "Upload File"}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            className="hidden"
          />
        </label>
      </div>
      {errorMsg && (
        <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
      )}
      {showPreview && (
        <div className="pt-1 flex items-center gap-3">
          <img
            src={value}
            alt="Preview"
            className="w-16 h-16 rounded-xl object-contain border border-slate-200 bg-slate-50 p-1"
          />
          <span className="text-[11px] text-slate-500">
            Preview terpasang. Jangan lupa klik tombol <strong>Simpan</strong> di bawah.
          </span>
        </div>
      )}
    </div>
  );
}

export function MultiImageUploadInput({
  label,
  folder = "general",
  maxRemaining = 5,
  onUploadedMany,
}: {
  label: string;
  folder?: string;
  maxRemaining?: number;
  onUploadedMany: (urls: string[]) => void;
}) {
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState("");

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0 || maxRemaining <= 0) return;

    const files = selected.slice(0, maxRemaining);
    const skipped = selected.length - files.length;
    setErrorMsg("");
    setProgress({ done: 0, total: files.length });

    const uploadedUrls: string[] = [];
    const errors: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const result = await uploadSingleFile(files[i], folder);
        if (result.ok && result.url) {
          uploadedUrls.push(result.url);
        } else {
          errors.push(`${files[i].name}: ${result.error || "gagal"}`);
        }
        setProgress({ done: i + 1, total: files.length });
      }

      if (uploadedUrls.length > 0) {
        onUploadedMany(uploadedUrls);
      }

      if (errors.length > 0) {
        setErrorMsg(errors.join(" | "));
      } else if (skipped > 0) {
        setErrorMsg(
          `${files.length} foto diunggah; ${skipped} foto lainnya dilewati karena batas maksimal 5 foto.`
        );
      }
    } catch {
      setErrorMsg("Gagal terhubung ke server saat mengunggah file.");
    } finally {
      e.target.value = "";
      setProgress(null);
    }
  }

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700">{label}</span>
        <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer shadow-xs">
          <UploadCloud className="w-4 h-4 text-blue-700" />
          <span>
            {progress
              ? `Mengunggah ${progress.done}/${progress.total}...`
              : `Pilih Foto (Maks ${maxRemaining} sekaligus)`}
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={Boolean(progress)}
            onChange={handleFiles}
            className="hidden"
          />
        </label>
      </div>
      {errorMsg && (
        <p className="text-xs font-semibold text-red-600">{errorMsg}</p>
      )}
    </div>
  );
}

export function ArticleImageInserter({
  onInsert,
  onClose,
}: {
  onInsert: (markdown: string) => void;
  onClose?: () => void;
}) {
  const [imgUrl, setImgUrl] = useState("");
  const [caption, setCaption] = useState("");

  function handleInsert() {
    const cleanUrl = imgUrl.trim();
    if (!cleanUrl) return;
    const cleanCap = caption.trim().replace(/[\[\]]/g, "");
    onInsert(`\n\n![${cleanCap}](${cleanUrl})\n\n`);
    setImgUrl("");
    setCaption("");
    onClose?.();
  }

  return (
    <div className="rounded-xl border border-[#3d3b6b]/20 bg-[#3d3b6b]/[0.03] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#3d3b6b]">
          Sisipkan Gambar ke Isi Artikel
        </span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            Tutup
          </button>
        )}
      </div>
      <FileUploadInput
        label="Upload / URL Gambar"
        value={imgUrl}
        onChange={setImgUrl}
        folder="events"
      />
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Caption gambar di bawah foto (opsional, mis. Coil Baja Ringan)"
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
        />
        <button
          type="button"
          disabled={!imgUrl.trim()}
          onClick={handleInsert}
          className="px-4 py-2 rounded-xl bg-[#3d3b6b] hover:bg-[#32305a] disabled:opacity-40 text-white text-xs font-bold shrink-0 transition-colors"
        >
          Sisipkan Gambar
        </button>
      </div>
    </div>
  );
}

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

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        fileName?: string;
        sizeLabel?: string;
      };
      if (res.ok && json.url) {
        onChange(json.url);
        if (onUploadedMeta && json.fileName && json.sizeLabel) {
          onUploadedMeta({
            fileName: json.fileName,
            sizeLabel: json.sizeLabel,
          });
        }
      }
    } finally {
      setUploading(false);
    }
  }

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
    </div>
  );
}

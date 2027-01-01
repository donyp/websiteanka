"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Brand, Category, PdfCatalogConfig } from "@/lib/types";
import { generateId, slugify } from "@/lib/format";
import { FileUploadInput, SectionHeader } from "./AdminShared";

const ICON_OPTIONS = [
  "wind",
  "hammer",
  "disc",
  "sprout",
  "wrench",
  "scale",
  "anchor",
  "paintbrush",
  "zap",
  "shield",
  "flame",
];

export function CategoriesManager({
  categories,
  onSave,
  saving,
}: {
  categories: Category[];
  onSave: (next: Category[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<Category[]>(categories);

  function addItem() {
    setItems([
      ...items,
      {
        id: generateId("cat"),
        name: "Kategori Baru",
        slug: `kategori-${items.length + 1}`,
        description: "",
        iconName: "wrench",
        imageUrl: "",
        order: items.length + 1,
        active: true,
      },
    ]);
  }

  function updateItem(idx: number, patch: Partial<Category>) {
    setItems(items.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Kategori Produk"
        description="Atur 11+ kategori alat, ikon, urutan tampil, dan status aktif."
        saving={saving}
        onSave={() =>
          onSave(
            items.map((c) => ({ ...c, slug: c.slug.trim() || slugify(c.name) }))
          )
        }
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#001259] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kategori</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((cat, idx) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase text-blue-700">
                #{idx + 1} • {cat.name}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={cat.active}
                    onChange={(e) =>
                      updateItem(idx, { active: e.target.checked })
                    }
                  />
                  Aktif
                </label>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={cat.name}
                  onChange={(e) => updateItem(idx, { name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Slug
                </label>
                <input
                  type="text"
                  value={cat.slug}
                  onChange={(e) => updateItem(idx, { slug: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Ikon Bawaan
                </label>
                <select
                  value={cat.iconName}
                  onChange={(e) =>
                    updateItem(idx, { iconName: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Urutan
                </label>
                <input
                  type="number"
                  value={cat.order}
                  onChange={(e) =>
                    updateItem(idx, { order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <FileUploadInput
                label="Foto Thumbnail Kategori (PNG transparan / WEBP / JPG)"
                value={cat.imageUrl}
                onChange={(url) => updateItem(idx, { imageUrl: url })}
                folder="categories"
                accept=".png,.webp,.jpg,.jpeg,.svg,image/*"
              />
              {cat.imageUrl && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#32305a] p-3 border border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.imageUrl}
                      alt={cat.name}
                      className="h-14 w-20 object-contain"
                    />
                    <span className="text-[11px] font-medium text-white/80">
                      Preview di kartu kategori
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateItem(idx, { imageUrl: "" })}
                    className="text-xs font-bold text-amber-300 hover:underline px-2 py-1"
                  >
                    Hapus Foto
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandsManager({
  brands,
  onSave,
  saving,
}: {
  brands: Brand[];
  onSave: (next: Brand[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<Brand[]>(brands);

  function addItem() {
    setItems([
      ...items,
      {
        id: generateId("brand"),
        name: "BRAND BARU",
        slug: `brand-${items.length + 1}`,
        tagline: "HIGH QUALITY TOOLS",
        primaryColor: "#1d4ed8",
        accentColor: "#facc15",
        logoUrl: "",
        order: items.length + 1,
        active: true,
      },
    ]);
  }

  function updateItem(idx: number, patch: Partial<Brand>) {
    setItems(items.map((b, i) => (i === idx ? { ...b, ...patch } : b)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Brand / Merek"
        description="Kelola daftar merek resmi (TORA, MURAKU, SGL, LINZ, TOBY, dll) dan logo."
        saving={saving}
        onSave={() =>
          onSave(
            items.map((b) => ({ ...b, slug: b.slug.trim() || slugify(b.name) }))
          )
        }
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#001259] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Brand</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((brand, idx) => (
          <div
            key={brand.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-blue-700">
                #{idx + 1} • {brand.name}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={brand.active}
                    onChange={(e) =>
                      updateItem(idx, { active: e.target.checked })
                    }
                  />
                  Aktif
                </label>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Nama Brand
                </label>
                <input
                  type="text"
                  value={brand.name}
                  onChange={(e) => updateItem(idx, { name: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={brand.tagline}
                  onChange={(e) => updateItem(idx, { tagline: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Warna Utama
                </label>
                <input
                  type="color"
                  value={brand.primaryColor}
                  onChange={(e) =>
                    updateItem(idx, { primaryColor: e.target.value })
                  }
                  className="w-full h-9 rounded-lg border border-slate-200 p-1"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Warna Aksen
                </label>
                <input
                  type="color"
                  value={brand.accentColor}
                  onChange={(e) =>
                    updateItem(idx, { accentColor: e.target.value })
                  }
                  className="w-full h-9 rounded-lg border border-slate-200 p-1"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Urutan
                </label>
                <input
                  type="number"
                  value={brand.order}
                  onChange={(e) =>
                    updateItem(idx, { order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <FileUploadInput
              label="Logo Brand (Opsional, PNG/SVG)"
              value={brand.logoUrl}
              onChange={(url) => updateItem(idx, { logoUrl: url })}
              folder="brands"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PdfCatalogManager({
  pdfCatalog,
  onSave,
  saving,
}: {
  pdfCatalog: PdfCatalogConfig;
  onSave: (next: PdfCatalogConfig) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<PdfCatalogConfig>(pdfCatalog);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Setup Katalog PDF Pricelist"
        description="Atur banner unduh katalog PDF yang tampil di halaman Katalog."
        saving={saving}
        onSave={() => onSave(form)}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 max-w-3xl shadow-xs">
        <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-800">
          <input
            type="checkbox"
            checked={form.enabled}
            onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
          />
          <span>Aktifkan Banner Katalog PDF di Halaman Katalog</span>
        </label>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Deskripsi Singkat
          </label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>

        {/* Link E-Katalog Heyzine ANKA */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#3d3b6b]">
            1. E-Katalog Heyzine — ANKA
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Teks Tombol
              </label>
              <input
                type="text"
                value={form.ankaLabel ?? "E-Katalog ANKA"}
                onChange={(e) =>
                  setForm({ ...form, ankaLabel: e.target.value })
                }
                placeholder="E-Katalog ANKA"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Link Heyzine ANKA
              </label>
              <input
                type="text"
                value={form.ankaUrl ?? ""}
                onChange={(e) => setForm({ ...form, ankaUrl: e.target.value })}
                placeholder="https://heyzine.com/flip-book/..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Link E-Katalog Heyzine Mega Tools */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#3d3b6b]">
            2. E-Katalog Heyzine — Mega Tools
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Teks Tombol
              </label>
              <input
                type="text"
                value={form.megaToolsLabel ?? "E-Katalog Mega Tools"}
                onChange={(e) =>
                  setForm({ ...form, megaToolsLabel: e.target.value })
                }
                placeholder="E-Katalog Mega Tools"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Link Heyzine Mega Tools
              </label>
              <input
                type="text"
                value={form.megaToolsUrl ?? ""}
                onChange={(e) =>
                  setForm({ ...form, megaToolsUrl: e.target.value })
                }
                placeholder="https://heyzine.com/flip-book/..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Judul Tombol Download PDF
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Download PDF Katalog"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>

        <FileUploadInput
          label="File PDF Katalog (atau biarkan /api/catalog-pdf untuk auto-generate)"
          value={form.fileUrl}
          onChange={(url) => setForm({ ...form, fileUrl: url })}
          folder="pdf"
          accept=".pdf,application/pdf"
          onUploadedMeta={(meta) =>
            setForm((prev) => ({
              ...prev,
              fileName: meta.fileName,
              fileSizeLabel: meta.sizeLabel,
            }))
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Label Ukuran File
            </label>
            <input
              type="text"
              value={form.fileSizeLabel}
              onChange={(e) =>
                setForm({ ...form, fileSizeLabel: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Tanggal Update
            </label>
            <input
              type="text"
              value={form.updatedLabel}
              onChange={(e) =>
                setForm({ ...form, updatedLabel: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

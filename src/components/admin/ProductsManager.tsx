"use client";

import React, { useMemo, useState } from "react";
import { Edit3, Plus, Search, Star, Trash2, X } from "lucide-react";
import { Brand, Category, Product, ProductVariant } from "@/lib/types";
import { formatIDR, generateId, slugify } from "@/lib/format";
import {
  FileUploadInput,
  MultiImageUploadInput,
  SectionHeader,
} from "./AdminShared";

export function ProductsManager({
  products,
  brands,
  categories,
  onSaveAll,
  saving,
}: {
  products: Product[];
  brands: Brand[];
  categories: Category[];
  onSaveAll: (next: Product[]) => Promise<void>;
  saving: boolean;
}) {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [specsText, setSpecsText] = useState("");

  React.useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing]);

  const catMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );
  const brandMap = useMemo(
    () => new Map(brands.map((b) => [b.id, b])),
    [brands]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filterCat && p.categoryId !== filterCat) return false;
      if (q) {
        const hitName = p.name.toLowerCase().includes(q);
        const hitSku = p.variants.some((v) => v.sku.toLowerCase().includes(q));
        if (!hitName && !hitSku) return false;
      }
      return true;
    });
  }, [products, search, filterCat]);

  function openNew() {
    const blank: Product = {
      id: generateId("prod"),
      name: "",
      slug: "",
      brandId: brands[0]?.id || "",
      categoryId: categories[0]?.id || "",
      description: "",
      specs: [],
      imageUrl: "/images/prod-bench-grinder.svg",
      featured: false,
      active: true,
      createdAt: new Date().toISOString(),
      variants: [
        {
          id: generateId("var"),
          sizeLabel: "Standard",
          sku: "SKU-001",
          price: 100000,
          uom: "PCS",
          cartonQty: "10 PCS",
        },
      ],
    };
    setSpecsText("");
    setEditing(blank);
  }

  function openEdit(p: Product) {
    setSpecsText(p.specs.join("\n"));
    setEditing(structuredClone(p));
  }

  async function handleSaveForm(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const finalProd: Product = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      specs: specsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const exists = products.some((p) => p.id === finalProd.id);
    const next = exists
      ? products.map((p) => (p.id === finalProd.id ? finalProd : p))
      : [finalProd, ...products];
    await onSaveAll(next);
    setEditing(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus produk ini?")) return;
    await onSaveAll(products.filter((p) => p.id !== id));
  }

  function addVariant() {
    if (!editing) return;
    const v: ProductVariant = {
      id: generateId("var"),
      sizeLabel: "",
      sku: "",
      price: 0,
      uom: "PCS",
      cartonQty: "1 PCS",
    };
    setEditing({ ...editing, variants: [...editing.variants, v] });
  }

  function updateVariant(idx: number, patch: Partial<ProductVariant>) {
    if (!editing) return;
    const next = editing.variants.map((v, i) =>
      i === idx ? { ...v, ...patch } : v
    );
    setEditing({ ...editing, variants: next });
  }

  function removeVariant(idx: number) {
    if (!editing || editing.variants.length <= 1) return;
    setEditing({
      ...editing,
      variants: editing.variants.filter((_, i) => i !== idx),
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Produk & Multi-Varian"
        description="Kelola katalog produk, SKU, ukuran/varian, harga pricelist IDR, dan status produk unggulan."
        action={
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 bg-brand-yellow hover:brightness-95 text-[#001259] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk</span>
          </button>
        }
      />

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama produk..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Product Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3.5 px-4">Produk</th>
                <th className="py-3.5 px-4">Brand / Kategori</th>
                <th className="py-3.5 px-4">Varian & Harga</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => {
                const brand = brandMap.get(p.brandId);
                const cat = catMap.get(p.categoryId);
                const firstV = p.variants[0];
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-12 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 line-clamp-1">
                            {p.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            /{p.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs font-bold text-brand-navy">
                        {brand?.name || "-"}
                      </div>
                      <div className="text-xs text-slate-500">
                        {cat?.name || "-"}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-xs font-semibold text-slate-700">
                        {p.variants.length} varian
                      </div>
                      {firstV && (
                        <div className="text-xs font-bold text-blue-700 tabular-nums">
                          {formatIDR(firstV.price)} / {firstV.uom}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            p.active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {p.active ? "Aktif" : "Nonaktif"}
                        </span>
                        {p.featured && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-50 text-amber-700">
                            <Star className="w-3 h-3 fill-current" />
                            Unggulan
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="p-2 rounded-lg text-blue-700 hover:bg-blue-50"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Editor */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-display text-xl font-extrabold text-brand-navy">
                {products.some((p) => p.id === editing.id)
                  ? "Edit Produk"
                  : "Tambah Produk Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Slug URL (otomatis jika kosong)
                  </label>
                  <input
                    type="text"
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    placeholder="tora-bench-grinder"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Brand *
                  </label>
                  <select
                    value={editing.brandId}
                    onChange={(e) =>
                      setEditing({ ...editing, brandId: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm bg-white"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori *
                  </label>
                  <select
                    value={editing.categoryId}
                    onChange={(e) =>
                      setEditing({ ...editing, categoryId: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <FileUploadInput
                label="Gambar Produk Utama"
                value={editing.imageUrl}
                onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                folder="products"
              />

              {/* Galeri Foto Tambahan (Maks 5 foto) */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Galeri Foto Tambahan ({(editing.gallery || []).length}/5)
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Maksimal 5 foto
                  </span>
                </div>
                {(editing.gallery || []).length < 5 ? (
                  <MultiImageUploadInput
                    label="Upload sekaligus (Ctrl/Shift + pilih hingga 5 foto)"
                    folder="products"
                    maxRemaining={5 - (editing.gallery || []).length}
                    onUploadedMany={(urls) => {
                      setEditing((prev) => {
                        if (!prev) return prev;
                        const current = prev.gallery || [];
                        return {
                          ...prev,
                          gallery: [...current, ...urls].slice(0, 5),
                        };
                      });
                    }}
                  />
                ) : (
                  <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                    Maksimal 5 foto galeri tambahan sudah tercapai. Hapus salah satu foto untuk mengganti.
                  </p>
                )}
                {(editing.gallery || []).length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 pt-1">
                    {(editing.gallery || []).map((imgUrl, gIdx) => (
                      <div
                        key={`${imgUrl}-${gIdx}`}
                        className="relative group rounded-xl border border-slate-200 bg-white p-1.5 aspect-square flex items-center justify-center"
                      >
                        <img
                          src={imgUrl}
                          alt={`Galeri ${gIdx + 1}`}
                          className="w-full h-full object-contain rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              gallery: (editing.gallery || []).filter(
                                (_, idx) => idx !== gIdx
                              ),
                            })
                          }
                          aria-label="Hapus foto galeri"
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 text-white hover:bg-red-700 inline-flex items-center justify-center shadow-sm"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Deskripsi Produk
                </label>
                <textarea
                  rows={3}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Poin Spesifikasi (1 baris = 1 poin)
                </label>
                <textarea
                  rows={3}
                  value={specsText}
                  onChange={(e) => setSpecsText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>

              {/* Variants Editor */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    Daftar Varian / Ukuran ({editing.variants.length})
                  </span>
                  <button
                    type="button"
                    onClick={addVariant}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Varian</span>
                  </button>
                </div>

                {editing.variants.map((v, idx) => (
                  <div
                    key={v.id}
                    className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-white p-3 rounded-xl border border-slate-200 items-end"
                  >
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">
                        Ukuran / Varian
                      </label>
                      <input
                        type="text"
                        required
                        value={v.sizeLabel}
                        onChange={(e) =>
                          updateVariant(idx, { sizeLabel: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">
                        Harga (IDR)
                      </label>
                      <input
                        type="number"
                        required
                        value={v.price}
                        onChange={(e) =>
                          updateVariant(idx, { price: Number(e.target.value) })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">
                        UoM
                      </label>
                      <input
                        type="text"
                        value={v.uom}
                        onChange={(e) =>
                          updateVariant(idx, { uom: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500">
                        Isi / Carton
                      </label>
                      <input
                        type="text"
                        value={v.cartonQty}
                        onChange={(e) =>
                          updateVariant(idx, { cartonQty: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={editing.variants.length <= 1}
                        onClick={() => removeVariant(idx)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) =>
                      setEditing({ ...editing, featured: e.target.checked })
                    }
                    className="rounded"
                  />
                  <span>Tampilkan di Produk Unggulan (Beranda)</span>
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.active}
                    onChange={(e) =>
                      setEditing({ ...editing, active: e.target.checked })
                    }
                    className="rounded"
                  />
                  <span>Produk Aktif</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-brand-navy text-white text-sm font-bold disabled:opacity-50"
                >
                  {saving ? "Menyimpan..." : "Simpan Produk"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

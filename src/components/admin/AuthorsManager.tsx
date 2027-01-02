"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Author } from "@/lib/types";
import { generateId, slugify } from "@/lib/format";
import { FileUploadInput, SectionHeader } from "./AdminShared";

export type SafeAuthorInput = Omit<Author, "passwordHash"> & {
  newPassword?: string;
};

export function AuthorsManager({
  authors,
  onSave,
  saving,
}: {
  authors: Omit<Author, "passwordHash">[];
  onSave: (next: SafeAuthorInput[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<SafeAuthorInput[]>(authors);

  function addItem() {
    setItems([
      ...items,
      {
        id: generateId("auth"),
        name: "Penulis Baru",
        slug: `penulis-${Date.now().toString(36)}`,
        email: `penulis${items.length + 1}@anka-aksesoris.co.id`,
        newPassword: "penulis123",
        roleTitle: "Content Writer",
        bio: "",
        avatarUrl: "/uploads/anka/anka-logo-dark.png",
        expertise: ["Konstruksi"],
        socials: { instagram: "", linkedin: "", website: "" },
        active: true,
        createdAt: new Date().toISOString(),
      },
    ]);
  }

  function updateItem(idx: number, patch: Partial<SafeAuthorInput>) {
    setItems(items.map((a, i) => (i === idx ? { ...a, ...patch } : a)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Akun & Profil Penulis Artikel"
        description="Kelola akun penulis yang dapat login ke Publisher Studio (/publisher) melalui halaman login."
        saving={saving}
        onSave={() =>
          onSave(
            items.map((a) => ({
              ...a,
              slug: a.slug.trim() || slugify(a.name),
            }))
          )
        }
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#3d3b6b] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Penulis</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((a, idx) => (
          <div
            key={a.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3d3b6b]">
                Penulis #{idx + 1} · {a.name}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={a.active}
                    onChange={(e) =>
                      updateItem(idx, { active: e.target.checked })
                    }
                  />
                  Aktif
                </label>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={a.name}
                onChange={(e) => {
                  const nextName = e.target.value;
                  const wasAuto = !a.slug || a.slug === slugify(a.name);
                  updateItem(idx, {
                    name: nextName,
                    slug: wasAuto ? slugify(nextName) || a.slug : a.slug,
                  });
                }}
                placeholder="Nama Penulis"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                value={a.roleTitle}
                onChange={(e) => updateItem(idx, { roleTitle: e.target.value })}
                placeholder="Jabatan / Role"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="email"
                value={a.email}
                onChange={(e) => updateItem(idx, { email: e.target.value })}
                placeholder="Email Login"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="password"
                value={a.newPassword || ""}
                onChange={(e) =>
                  updateItem(idx, { newPassword: e.target.value })
                }
                placeholder="Password baru (opsional)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>

            <FileUploadInput
              label="Avatar Penulis"
              value={a.avatarUrl}
              onChange={(url) => updateItem(idx, { avatarUrl: url })}
              folder="authors"
            />

            <textarea
              rows={2}
              value={a.bio}
              onChange={(e) => updateItem(idx, { bio: e.target.value })}
              placeholder="Bio singkat penulis"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

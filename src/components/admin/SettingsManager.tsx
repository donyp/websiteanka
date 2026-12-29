"use client";

import React, { useState } from "react";
import { FontPresetId, SiteSettings } from "@/lib/types";
import { FileUploadInput, SectionHeader } from "./AdminShared";

const FONT_OPTIONS: {
  id: FontPresetId;
  name: string;
  desc: string;
}[] = [
  {
    id: "barlow-jakarta",
    name: "Barlow + Plus Jakarta Sans (Default)",
    desc: "Tegas industrial untuk heading & modern bersih untuk teks katalog.",
  },
  {
    id: "space-inter",
    name: "Space Grotesk + Inter",
    desc: "Geometris teknikal & ultra-legible untuk spesifikasi teknis.",
  },
  {
    id: "sora-dm",
    name: "Sora + DM Sans",
    desc: "Modern kontemporer dengan keterbacaan tinggi di mobile.",
  },
  {
    id: "outfit-manrope",
    name: "Outfit + Manrope",
    desc: "Rounded-industrial yang ramah namun tetap profesional.",
  },
];

export function SettingsManager({
  settings,
  onSave,
  saving,
}: {
  settings: SiteSettings;
  onSave: (next: SiteSettings) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<SiteSettings>(settings);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Identitas Website, Font & Tampilan"
        description="Atur identitas perusahaan, logo, font pairing, warna tema, pre-footer CTA, footer, dan media sosial."
        saving={saving}
        onSave={() => onSave(form)}
      />

      {/* Identity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Identitas Perusahaan & Brand
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Singkatan Perusahaan (Header)
            </label>
            <input
              type="text"
              value={form.companyShortName}
              onChange={(e) =>
                setForm({ ...form, companyShortName: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Lengkap Perusahaan
            </label>
            <input
              type="text"
              value={form.companyFullName}
              onChange={(e) =>
                setForm({ ...form, companyFullName: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Judul Website (SEO Title)
            </label>
            <input
              type="text"
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Badge Hero (Judul / Subjudul)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={form.brandBadgeTitle}
                onChange={(e) =>
                  setForm({ ...form, brandBadgeTitle: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={form.brandBadgeSubtitle}
                onChange={(e) =>
                  setForm({ ...form, brandBadgeSubtitle: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FileUploadInput
            label="Logo Header Putih/Scrolled (Gelap)"
            value={form.logoUrl}
            onChange={(url) => setForm({ ...form, logoUrl: url })}
            folder="logo"
          />
          <FileUploadInput
            label="Logo Background Gelap / Hero / Footer (Putih)"
            value={form.logoWhiteUrl || ""}
            onChange={(url) => setForm({ ...form, logoWhiteUrl: url })}
            folder="logo"
          />
        </div>
      </div>

      {/* Typography & Colors */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Tipografi (Font Berbeda) & Warna Tema
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FONT_OPTIONS.map((f) => {
            const active = form.fontPreset === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setForm({ ...form, fontPreset: f.id })}
                className={`text-left rounded-xl border p-4 transition-all ${
                  active
                    ? "border-blue-700 bg-blue-50/70 ring-2 ring-blue-600/20"
                    : "border-slate-200 hover:border-blue-400"
                }`}
              >
                <div className="text-sm font-bold text-brand-navy">
                  {f.name}
                </div>
                <div className="text-xs text-slate-500 mt-1">{f.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2 max-w-md">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Warna Utama (Deep Navy)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.primaryNavy}
                onChange={(e) =>
                  setForm({ ...form, primaryNavy: e.target.value })
                }
                className="w-12 h-9 rounded-lg border border-slate-200 p-1"
              />
              <span className="text-xs font-mono text-slate-600">
                {form.primaryNavy}
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Warna Aksen (Yellow)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={form.accentYellow}
                onChange={(e) =>
                  setForm({ ...form, accentYellow: e.target.value })
                }
                className="w-12 h-9 rounded-lg border border-slate-200 p-1"
              />
              <span className="text-xs font-mono text-slate-600">
                {form.accentYellow}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pre-Footer & Footer & Socials */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Pre-Footer CTA, Footer & Sosial Media
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={form.ctaBannerTitle}
            onChange={(e) =>
              setForm({ ...form, ctaBannerTitle: e.target.value })
            }
            placeholder="Judul Pre-Footer CTA"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={form.ctaBannerButtonText}
            onChange={(e) =>
              setForm({ ...form, ctaBannerButtonText: e.target.value })
            }
            placeholder="Teks Tombol CTA"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <input
          type="text"
          value={form.ctaBannerSubtitle}
          onChange={(e) =>
            setForm({ ...form, ctaBannerSubtitle: e.target.value })
          }
          placeholder="Subjudul Pre-Footer CTA"
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
        <textarea
          rows={2}
          value={form.footerDescription}
          onChange={(e) =>
            setForm({ ...form, footerDescription: e.target.value })
          }
          placeholder="Deskripsi Footer"
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />
        <input
          type="text"
          value={form.copyrightText}
          onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
          placeholder="Teks Copyright"
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <input
            type="text"
            value={form.socialLinks.facebook}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, facebook: e.target.value },
              })
            }
            placeholder="URL Facebook"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={form.socialLinks.instagram}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, instagram: e.target.value },
              })
            }
            placeholder="URL Instagram"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={form.socialLinks.youtube}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, youtube: e.target.value },
              })
            }
            placeholder="URL YouTube"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={form.socialLinks.tiktok}
            onChange={(e) =>
              setForm({
                ...form,
                socialLinks: { ...form.socialLinks, tiktok: e.target.value },
              })
            }
            placeholder="URL TikTok"
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export function AdminAccountManager({
  adminProfile,
  onSave,
  saving,
}: {
  adminProfile: { name: string; email: string };
  onSave: (payload: {
    name: string;
    email: string;
    currentPassword?: string;
    newPassword?: string;
  }) => Promise<void>;
  saving: boolean;
}) {
  const [name, setName] = useState(adminProfile.name);
  const [email, setEmail] = useState(adminProfile.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Akun & Keamanan Admin"
        description="Ubah nama, email login, atau password Backoffice."
        saving={saving}
        onSave={async () => {
          await onSave({
            name,
            email,
            currentPassword: currentPassword || undefined,
            newPassword: newPassword || undefined,
          });
          setCurrentPassword("");
          setNewPassword("");
        }}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 max-w-xl shadow-xs">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Nama Admin
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Email Login
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <hr className="border-slate-200" />
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Password Saat Ini (isi jika ingin ganti password)
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Password Baru (minimal 6 karakter)
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

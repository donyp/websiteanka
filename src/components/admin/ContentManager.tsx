"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  AboutConfig,
  EventItem,
  HeroConfig,
  VideoTutorial,
} from "@/lib/types";
import { generateId, slugify } from "@/lib/format";
import {
  ArticleImageInserter,
  FileUploadInput,
  SectionHeader,
} from "./AdminShared";

export function HeroManager({
  hero,
  onSave,
  saving,
}: {
  hero: HeroConfig;
  onSave: (next: HeroConfig) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<HeroConfig>(hero);

  function addSlide() {
    setForm({
      ...form,
      slides: [
        ...form.slides,
        {
          id: generateId("slide"),
          badge: "NEW PRODUCT",
          title: "PRODUK BARU",
          subtitle: "POWERFUL • DURABLE",
          modelCode: "Mod. TR-NEW",
          imageUrl: "/images/hero-demolition.svg",
          linkHref: "/catalog",
          order: form.slides.length + 1,
          active: true,
        },
      ],
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Hero & Promo Slider"
        description="Atur judul utama Hero, tombol CTA, 3 highlight bar, dan slide promo carousel di sisi kanan."
        saving={saving}
        onSave={() => onSave(form)}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Teks & CTA Hero
        </h3>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Heading Utama (H1)
          </label>
          <input
            type="text"
            value={form.heading}
            onChange={(e) => setForm({ ...form, heading: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Subtitle
          </label>
          <textarea
            rows={2}
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              CTA Utama
            </label>
            <input
              type="text"
              value={form.primaryCtaText}
              onChange={(e) =>
                setForm({ ...form, primaryCtaText: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Link CTA Utama
            </label>
            <input
              type="text"
              value={form.primaryCtaHref}
              onChange={(e) =>
                setForm({ ...form, primaryCtaHref: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              CTA Sekunder
            </label>
            <input
              type="text"
              value={form.secondaryCtaText}
              onChange={(e) =>
                setForm({ ...form, secondaryCtaText: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Link CTA Sekunder
            </label>
            <input
              type="text"
              value={form.secondaryCtaHref}
              onChange={(e) =>
                setForm({ ...form, secondaryCtaHref: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <h3 className="font-display text-lg font-bold text-slate-900">
          3 Highlight Bar Hero
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {form.highlights.map((hl, idx) => (
            <div
              key={hl.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
            >
              <input
                type="text"
                value={hl.title}
                onChange={(e) => {
                  const next = [...form.highlights];
                  next[idx] = { ...hl, title: e.target.value };
                  setForm({ ...form, highlights: next });
                }}
                placeholder="Judul"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold"
              />
              <input
                type="text"
                value={hl.subtitle}
                onChange={(e) => {
                  const next = [...form.highlights];
                  next[idx] = { ...hl, subtitle: e.target.value };
                  setForm({ ...form, highlights: next });
                }}
                placeholder="Subjudul"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Slides */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Slide Promo Carousel ({form.slides.length})
          </h3>
          <button
            type="button"
            onClick={addSlide}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#001259] font-extrabold text-xs px-3.5 py-2 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Slide</span>
          </button>
        </div>

        <div className="space-y-4">
          {form.slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-blue-700">
                  Slide #{idx + 1}
                </span>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={slide.active}
                      onChange={(e) => {
                        const next = [...form.slides];
                        next[idx] = { ...slide, active: e.target.checked };
                        setForm({ ...form, slides: next });
                      }}
                    />
                    Aktif
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        slides: form.slides.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600 p-1 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={slide.badge}
                  onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...slide, badge: e.target.value };
                    setForm({ ...form, slides: next });
                  }}
                  placeholder="Badge (NEW PRODUCT)"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...slide, title: e.target.value };
                    setForm({ ...form, slides: next });
                  }}
                  placeholder="Judul Slide"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.modelCode}
                  onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...slide, modelCode: e.target.value };
                    setForm({ ...form, slides: next });
                  }}
                  placeholder="Kode Model"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={slide.linkHref}
                  onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...slide, linkHref: e.target.value };
                    setForm({ ...form, slides: next });
                  }}
                  placeholder="Link (/catalog/...)"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
              </div>

              <FileUploadInput
                label="Gambar Banner Slide"
                value={slide.imageUrl}
                onChange={(url) => {
                  const next = [...form.slides];
                  next[idx] = { ...slide, imageUrl: url };
                  setForm({ ...form, slides: next });
                }}
                folder="slides"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutManager({
  about,
  onSave,
  saving,
}: {
  about: AboutConfig;
  onSave: (next: AboutConfig) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<AboutConfig>(about);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Profil Perusahaan & Quality Assurance"
        description="Edit teks profil perusahaan, 4 kartu keunggulan, angka statistik, dan kartu Quality Assurance."
        saving={saving}
        onSave={() => onSave(form)}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Eyebrow
            </label>
            <input
              type="text"
              value={form.eyebrow}
              onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Heading
            </label>
            <input
              type="text"
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Subheading Italic
            </label>
            <input
              type="text"
              value={form.subheading}
              onChange={(e) => setForm({ ...form, subheading: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Paragraf Profil (pisahkan dengan baris kosong)
          </label>
          <textarea
            rows={4}
            value={form.paragraphs.join("\n\n")}
            onChange={(e) =>
              setForm({
                ...form,
                paragraphs: e.target.value
                  .split(/\n\s*\n/)
                  .map((p) => p.trim())
                  .filter(Boolean),
              })
            }
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {form.stats.map((st, idx) => (
            <div
              key={st.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex gap-3"
            >
              <input
                type="text"
                value={st.value}
                onChange={(e) => {
                  const next = [...form.stats];
                  next[idx] = { ...st, value: e.target.value };
                  setForm({ ...form, stats: next });
                }}
                className="w-24 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                value={st.label}
                onChange={(e) => {
                  const next = [...form.stats];
                  next[idx] = { ...st, label: e.target.value };
                  setForm({ ...form, stats: next });
                }}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="text-xs font-extrabold uppercase text-brand-navy">
            Kartu Quality Assurance
          </div>
          <input
            type="text"
            value={form.qaCard.title}
            onChange={(e) =>
              setForm({
                ...form,
                qaCard: { ...form.qaCard, title: e.target.value },
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold"
          />
          <textarea
            rows={2}
            value={form.qaCard.description}
            onChange={(e) =>
              setForm({
                ...form,
                qaCard: { ...form.qaCard, description: e.target.value },
              })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export function EventsManager({
  events,
  onSave,
  saving,
}: {
  events: EventItem[];
  onSave: (next: EventItem[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<EventItem[]>(events);

  function addItem() {
    setItems([
      {
        id: generateId("evt"),
        title: "PROMO EVENT BARU",
        slug: `event-${Date.now().toString(36)}`,
        dateLabel: "01 January 2027",
        period: "1 Jan 2027 – 31 Des 2027",
        rewardTarget: "Akumulasi Belanja Rp500 Juta",
        departure: "2028",
        summary: "Ringkasan program promo terbaru.",
        content: "Detail syarat dan ketentuan program.",
        imageUrl: "/images/event-chengdu.svg",
        featured: true,
        active: true,
      },
      ...items,
    ]);
  }

  function updateItem(idx: number, patch: Partial<EventItem>) {
    setItems(items.map((e, i) => (i === idx ? { ...e, ...patch } : e)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Artikel & Wawasan"
        description="Kelola artikel, panduan aplikasi material, dan informasi produk untuk halaman Artikel."
        saving={saving}
        onSave={() =>
          onSave(
            items.map((e) => ({ ...e, slug: e.slug.trim() || slugify(e.title) }))
          )
        }
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#3d3b6b] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Artikel</span>
          </button>
        }
      />

      <div className="space-y-5">
        {items.map((evt, idx) => (
          <div
            key={evt.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-blue-700">
                Event #{idx + 1}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={evt.active}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={evt.title}
                onChange={(e) => updateItem(idx, { title: e.target.value })}
                placeholder="Judul Event"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold"
              />
              <input
                type="text"
                value={evt.dateLabel}
                onChange={(e) =>
                  updateItem(idx, { dateLabel: e.target.value })
                }
                placeholder="Tanggal Rilis (e.g. 01 June 2026)"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={evt.period}
                onChange={(e) => updateItem(idx, { period: e.target.value })}
                placeholder="Periode Program"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={evt.rewardTarget}
                onChange={(e) =>
                  updateItem(idx, { rewardTarget: e.target.value })
                }
                placeholder="Target Reward"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={evt.departure}
                onChange={(e) =>
                  updateItem(idx, { departure: e.target.value })
                }
                placeholder="Jadwal Keberangkatan"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <FileUploadInput
              label="Banner Event"
              value={evt.imageUrl}
              onChange={(url) => updateItem(idx, { imageUrl: url })}
              folder="events"
            />

            <textarea
              rows={2}
              value={evt.summary}
              onChange={(e) => updateItem(idx, { summary: e.target.value })}
              placeholder="Ringkasan singkat"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />

            <ArticleImageInserter
              onInsert={(md) =>
                updateItem(idx, { content: `${evt.content}${md}` })
              }
            />

            <textarea
              rows={4}
              value={evt.content}
              onChange={(e) => updateItem(idx, { content: e.target.value })}
              placeholder="Detail lengkap artikel (gunakan ![Caption](url) untuk gambar di tengah teks)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TutorialsManager({
  tutorials,
  onSave,
  saving,
}: {
  tutorials: VideoTutorial[];
  onSave: (next: VideoTutorial[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<VideoTutorial[]>(tutorials);

  function addItem() {
    setItems([
      {
        id: generateId("tut"),
        title: "Tutorial Produk Baru",
        slug: `tutorial-${Date.now().toString(36)}`,
        platform: "Instagram",
        duration: "01:00",
        thumbnailUrl: "/images/hero-demolition.svg",
        videoUrl: "https://www.instagram.com/",
        description: "Deskripsi video tutorial.",
        active: true,
        createdAt: new Date().toISOString(),
      },
      ...items,
    ]);
  }

  function updateItem(idx: number, patch: Partial<VideoTutorial>) {
    setItems(items.map((t, i) => (i === idx ? { ...t, ...patch } : t)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Video Tutorial"
        description="Kelola daftar video tutorial Instagram, TikTok, dan YouTube."
        saving={saving}
        onSave={() =>
          onSave(
            items.map((t) => ({ ...t, slug: t.slug.trim() || slugify(t.title) }))
          )
        }
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#001259] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Video</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((tut, idx) => (
          <div
            key={tut.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-blue-700">
                Video #{idx + 1}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={tut.active}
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

            <input
              type="text"
              value={tut.title}
              onChange={(e) => updateItem(idx, { title: e.target.value })}
              placeholder="Judul Video"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={tut.platform}
                onChange={(e) =>
                  updateItem(idx, {
                    platform: e.target.value as VideoTutorial["platform"],
                  })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
              >
                <option value="Instagram">Instagram</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube">YouTube</option>
              </select>
              <input
                type="text"
                value={tut.duration}
                onChange={(e) => updateItem(idx, { duration: e.target.value })}
                placeholder="Durasi (01:15)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <input
              type="text"
              value={tut.videoUrl}
              onChange={(e) => updateItem(idx, { videoUrl: e.target.value })}
              placeholder="URL Video (Instagram/TikTok/YouTube)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />

            <FileUploadInput
              label="Thumbnail Video"
              value={tut.thumbnailUrl}
              onChange={(url) => updateItem(idx, { thumbnailUrl: url })}
              folder="tutorials"
            />

            <textarea
              rows={2}
              value={tut.description}
              onChange={(e) => updateItem(idx, { description: e.target.value })}
              placeholder="Deskripsi singkat"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

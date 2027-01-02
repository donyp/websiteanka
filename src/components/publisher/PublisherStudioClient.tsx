"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bold,
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  List,
  ListOrdered,
  LogOut,
  Plus,
  Quote,
  Save,
  Search,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { ArticleStatus, Author, EventItem } from "@/lib/types";
import { generateId, slugify } from "@/lib/format";
import {
  ArticleImageInserter,
  FileUploadInput,
} from "@/components/admin/AdminShared";
import { ArticleBody } from "@/components/public/ArticleBody";

type SafeAuthor = Omit<Author, "passwordHash">;

const ARTICLE_CATEGORIES = [
  "Panduan Material",
  "Tips Aplikasi",
  "Review Produk",
  "Berita Proyek",
  "Edukasi Konstruksi",
];

export function PublisherStudioClient({
  initialAuthor,
  initialArticles,
}: {
  initialAuthor: SafeAuthor;
  initialArticles: EventItem[];
}) {
  const router = useRouter();
  const [author, setAuthor] = useState<SafeAuthor>(initialAuthor);
  const [articles, setArticles] = useState<EventItem[]>(initialArticles);
  const [activeTab, setActiveTab] = useState<"articles" | "profile">("articles");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | ArticleStatus>("Semua");
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [previewMode, setPreviewMode] = useState<"write" | "split" | "preview">("split");
  const [showImageInserter, setShowImageInserter] = useState(false);
  const [tagsText, setTagsText] = useState("");
  const contentRef = useRef<HTMLTextAreaElement>(null);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: author.name,
    slug: author.slug,
    roleTitle: author.roleTitle,
    bio: author.bio,
    avatarUrl: author.avatarUrl,
    expertiseText: author.expertise.join(", "),
    email: author.email,
    instagram: author.socials.instagram,
    linkedin: author.socials.linkedin,
    website: author.socials.website,
    currentPassword: "",
    newPassword: "",
  });

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  function showToast(type: "ok" | "err", msg: string) {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  }

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      const st: ArticleStatus = a.status || (a.active ? "Published" : "Draft");
      if (statusFilter !== "Semua" && st !== statusFilter) return false;
      if (q && !a.title.toLowerCase().includes(q) && !a.period.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [articles, search, statusFilter]);

  const publishedCount = articles.filter(
    (a) => (a.status || (a.active ? "Published" : "Draft")) === "Published"
  ).length;
  const draftCount = articles.filter(
    (a) => (a.status || (a.active ? "Published" : "Draft")) === "Draft"
  ).length;

  function openNewArticle() {
    const blank: EventItem = {
      id: generateId("art"),
      title: "",
      slug: "",
      dateLabel: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      period: "Panduan Material",
      rewardTarget: "",
      departure: author.name,
      authorId: author.id,
      status: "Draft",
      readTime: "2 menit",
      tags: [],
      seoTitle: "",
      seoDescription: "",
      summary: "",
      content: "",
      imageUrl: "/images/event-chengdu.svg",
      featured: true,
      active: false,
    };
    setTagsText("");
    setEditing(blank);
  }

  function openEditArticle(art: EventItem) {
    setTagsText((art.tags || []).join(", "));
    setEditing(structuredClone(art));
  }

  function insertFormatting(prefix: string, suffix = "", placeholder = "Teks") {
    if (!editing || !contentRef.current) return;
    const el = contentRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = editing.content.slice(start, end) || placeholder;
    const nextContent =
      editing.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      editing.content.slice(end);
    setEditing({ ...editing, content: nextContent });
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 0);
  }

  async function handleSaveArticle(targetStatus?: ArticleStatus) {
    if (!editing) return;
    setSaving(true);
    try {
      const payload: EventItem = {
        ...editing,
        status: targetStatus || editing.status || "Published",
        slug: editing.slug.trim() || slugify(editing.title),
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = await fetch("/api/publisher", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "saveArticle", data: payload }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        articles?: EventItem[];
        error?: string;
      };
      if (!res.ok) {
        showToast("err", json.error || "Gagal menyimpan artikel.");
      } else {
        if (json.articles) setArticles(json.articles);
        setEditing(null);
        showToast(
          "ok",
          payload.status === "Published"
            ? "Artikel berhasil dipublikasikan!"
            : "Draft artikel disimpan."
        );
        router.refresh();
      }
    } catch {
      showToast("err", "Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteArticle(id: string) {
    if (!confirm("Hapus artikel ini secara permanen?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/publisher", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "deleteArticle", id }),
      });
      const json = (await res.json()) as { articles?: EventItem[]; error?: string };
      if (res.ok && json.articles) {
        setArticles(json.articles);
        showToast("ok", "Artikel dihapus.");
        router.refresh();
      } else {
        showToast("err", json.error || "Gagal menghapus artikel.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/publisher", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "updateProfile",
          data: {
            name: profileForm.name,
            slug: profileForm.slug,
            roleTitle: profileForm.roleTitle,
            bio: profileForm.bio,
            avatarUrl: profileForm.avatarUrl,
            expertise: profileForm.expertiseText
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
            socials: {
              instagram: profileForm.instagram,
              linkedin: profileForm.linkedin,
              website: profileForm.website,
            },
            email: profileForm.email,
            currentPassword: profileForm.currentPassword || undefined,
            newPassword: profileForm.newPassword || undefined,
          },
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        author?: SafeAuthor;
        error?: string;
      };
      if (!res.ok || !json.author) {
        showToast("err", json.error || "Gagal menyimpan profil.");
      } else {
        setAuthor(json.author);
        setProfileForm((prev) => ({
          ...prev,
          slug: json.author!.slug,
          currentPassword: "",
          newPassword: "",
        }));
        showToast("ok", "Profil penulis berhasil diperbarui.");
        router.refresh();
      }
    } catch {
      showToast("err", "Terjadi kesalahan jaringan.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const wordCount = editing
    ? editing.content.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const estMinutes = Math.max(1, Math.ceil(wordCount / 180));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Topbar */}
      <header className="bg-[#3d3b6b] text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-yellow text-[#3d3b6b] flex items-center justify-center font-display font-extrabold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-lg leading-none">
                ANKA PUBLISHER STUDIO
              </div>
              <div className="text-[11px] text-white/75 mt-0.5">
                Editorial Workspace · {author.name}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={`/authors/${author.slug}`}
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-xl transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>Profil Publik</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <Link
              href="/articles"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-xl transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Lihat Artikel</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-red-500/20 hover:bg-red-500/30 text-red-100 px-3.5 py-2 rounded-xl transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white ${
              toast.type === "ok" ? "bg-emerald-600" : "bg-red-600"
            }`}
          >
            {toast.msg}
          </div>
        </div>
      )}

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-6">
        {/* Sub-nav Tabs (when not in full-screen editor) */}
        {!editing && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setActiveTab("articles")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "articles"
                    ? "bg-[#3d3b6b] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Artikel Saya ({articles.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTab === "profile"
                    ? "bg-[#3d3b6b] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profil Penulis</span>
              </button>
            </div>

            {activeTab === "articles" && (
              <button
                type="button"
                onClick={openNewArticle}
                className="inline-flex items-center justify-center gap-2 bg-brand-yellow hover:brightness-95 text-[#3d3b6b] font-extrabold text-sm px-5 py-2.5 rounded-xl shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Tulis Artikel Baru</span>
              </button>
            )}
          </div>
        )}

        {/* TAB 1: ARTICLES LIST */}
        {activeTab === "articles" && !editing && (
          <div className="space-y-6">
            {/* Editorial Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                <div className="text-xs font-bold uppercase text-slate-400">
                  Total Artikel
                </div>
                <div className="font-display text-3xl font-extrabold text-brand-navy mt-1">
                  {articles.length}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                <div className="text-xs font-bold uppercase text-emerald-600">
                  Terpublikasi
                </div>
                <div className="font-display text-3xl font-extrabold text-emerald-700 mt-1">
                  {publishedCount}
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                <div className="text-xs font-bold uppercase text-amber-600">
                  Draft
                </div>
                <div className="font-display text-3xl font-extrabold text-amber-600 mt-1">
                  {draftCount}
                </div>
              </div>
            </div>

            {/* Filter & Search */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari judul atau kategori artikel..."
                  className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-1.5">
                {(["Semua", "Published", "Draft"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      statusFilter === st
                        ? "bg-[#3d3b6b] text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Table/Cards */}
            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
                <p className="font-display text-lg font-bold text-slate-700">
                  Belum ada artikel
                </p>
                <p className="text-sm text-slate-500">
                  Mulai tulis artikel profesional pertama Anda sekarang.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredArticles.map((art) => {
                  const st: ArticleStatus =
                    art.status || (art.active ? "Published" : "Draft");
                  return (
                    <div
                      key={art.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-4"
                    >
                      <div className="flex gap-4">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-24 h-20 rounded-xl object-cover border border-slate-100 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                                st === "Published"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-amber-50 text-amber-700"
                              }`}
                            >
                              {st}
                            </span>
                            <span className="text-[11px] font-bold text-[#3d3b6b]">
                              {art.period}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-extrabold text-slate-900 line-clamp-2">
                            {art.title}
                          </h3>
                          <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-3">
                            <span>{art.dateLabel}</span>
                            {art.readTime && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {art.readTime}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/${art.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#3d3b6b]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Lihat</span>
                        </Link>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditArticle(art)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#3d3b6b] hover:text-white text-xs font-bold text-slate-700 transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteArticle(art.id)}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                            aria-label="Hapus artikel"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* PROFESSIONAL ARTICLE EDITOR */}
        {activeTab === "articles" && editing && (
          <div className="space-y-5">
            {/* Editor Action Bar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Kembali
                </button>
                <div className="text-xs text-slate-500">
                  <strong>{wordCount}</strong> kata · Estimasi baca{" "}
                  <strong>{estMinutes} menit</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  {(["write", "split", "preview"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPreviewMode(m)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold capitalize ${
                        previewMode === m
                          ? "bg-white text-[#3d3b6b] shadow-xs"
                          : "text-slate-600"
                      }`}
                    >
                      {m === "write" ? "Tulis" : m === "split" ? "Split" : "Preview"}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveArticle("Draft")}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-50"
                >
                  Simpan Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveArticle("Published")}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#3d3b6b] hover:opacity-95 text-white text-xs font-bold shadow-sm disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{saving ? "Menyimpan..." : "Publikasikan"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main Editor / Preview Area */}
              <div className="lg:col-span-8 space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
                  <input
                    type="text"
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    placeholder="Judul Artikel yang Menarik & Profesional..."
                    className="w-full font-display text-2xl font-extrabold text-brand-navy placeholder:text-slate-300 focus:outline-none"
                  />

                  {/* Formatting Toolbar */}
                  <div className="flex flex-wrap items-center gap-1 py-2 px-2 rounded-xl bg-slate-50 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => insertFormatting("## ", "", "Subjudul Bagian")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Heading 2"
                    >
                      <Heading2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("### ", "", "Subjudul Kecil")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Heading 3"
                    >
                      <Heading3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("**", "**", "teks tebal")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Tebal (Bold)"
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("*", "*", "teks miring")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Miring (Italic)"
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("- ", "", "Poin penting")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Bullet List"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("1. ", "", "Langkah pertama")}
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Numbered List"
                    >
                      <ListOrdered className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertFormatting("> Tips Teknis: ", "", "Catatan penting untuk pembaca")
                      }
                      className="p-2 rounded-lg hover:bg-white text-slate-700"
                      title="Quote / Callout Box"
                    >
                      <Quote className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowImageInserter((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        showImageInserter
                          ? "bg-[#3d3b6b] text-white"
                          : "hover:bg-white text-[#3d3b6b]"
                      }`}
                      title="Sisipkan Gambar di Posisi Kursor"
                    >
                      <ImagePlus className="w-4 h-4" />
                      <span>Sisipkan Gambar</span>
                    </button>
                  </div>

                  {showImageInserter && (
                    <ArticleImageInserter
                      onClose={() => setShowImageInserter(false)}
                      onInsert={(md) => insertFormatting(md, "", "")}
                    />
                  )}

                  {/* Write / Split / Preview Panes */}
                  <div
                    className={`grid gap-4 ${
                      previewMode === "split" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {previewMode !== "preview" && (
                      <textarea
                        ref={contentRef}
                        rows={18}
                        value={editing.content}
                        onChange={(e) =>
                          setEditing({ ...editing, content: e.target.value })
                        }
                        placeholder="Tulis isi artikel di sini... Gunakan toolbar di atas untuk subjudul (##), tebal (**teks**), daftar (- / 1.), atau kutipan (>)."
                        className="w-full rounded-xl border border-slate-200 p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#3d3b6b]"
                      />
                    )}
                    {previewMode !== "write" && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 max-h-[460px] overflow-y-auto">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                          Live Editorial Preview
                        </div>
                        {editing.content ? (
                          <ArticleBody content={editing.content} />
                        ) : (
                          <p className="text-sm text-slate-400 italic">
                            Pratinjau artikel akan tampil di sini...
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Metadata & Cover Sidebar */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
                  <h3 className="font-display text-base font-extrabold text-brand-navy">
                    Pengaturan Artikel
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kategori Artikel
                    </label>
                    <select
                      value={editing.period}
                      onChange={(e) =>
                        setEditing({ ...editing, period: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
                    >
                      {ARTICLE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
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
                      placeholder="panduan-memilih-insulasi"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>

                  <FileUploadInput
                    label="Foto Cover Artikel"
                    value={editing.imageUrl}
                    onChange={(url) => setEditing({ ...editing, imageUrl: url })}
                    folder="articles"
                  />
                  {editing.imageUrl && (
                    <img
                      src={editing.imageUrl}
                      alt="Cover preview"
                      className="w-full aspect-[16/10] object-cover rounded-xl border border-slate-200"
                    />
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Ringkasan (Excerpt)
                    </label>
                    <textarea
                      rows={3}
                      value={editing.summary}
                      onChange={(e) =>
                        setEditing({ ...editing, summary: e.target.value })
                      }
                      placeholder="Ringkasan singkat untuk tampilan daftar artikel..."
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tags (pisahkan dengan koma)
                    </label>
                    <input
                      type="text"
                      value={tagsText}
                      onChange={(e) => setTagsText(e.target.value)}
                      placeholder="Insulasi, Atap, Proyek"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-3">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                      SEO Metadata (Opsional)
                    </div>
                    <input
                      type="text"
                      value={editing.seoTitle || ""}
                      onChange={(e) =>
                        setEditing({ ...editing, seoTitle: e.target.value })
                      }
                      placeholder="SEO Meta Title"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                    <textarea
                      rows={2}
                      value={editing.seoDescription || ""}
                      onChange={(e) =>
                        setEditing({ ...editing, seoDescription: e.target.value })
                      }
                      placeholder="SEO Meta Description"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AUTHOR PROFILE */}
        {activeTab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs max-w-4xl space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-center gap-4">
                <img
                  src={profileForm.avatarUrl || "/uploads/anka/anka-logo-dark.png"}
                  alt={profileForm.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 bg-slate-50"
                />
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-brand-navy">
                    Profil Penulis
                  </h2>
                  <p className="text-xs text-slate-500">
                    Profil ini tampil di setiap artikel dan di halaman publik{" "}
                    <Link
                      href={`/authors/${author.slug}`}
                      target="_blank"
                      className="text-[#3d3b6b] font-bold hover:underline"
                    >
                      /authors/{author.slug}
                    </Link>
                  </p>
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-[#3d3b6b] hover:opacity-95 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-xs disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Menyimpan..." : "Simpan Profil"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Lengkap Penulis *
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => {
                    const nextName = e.target.value;
                    const wasAutoSlug =
                      !profileForm.slug ||
                      profileForm.slug === slugify(profileForm.name) ||
                      profileForm.slug === author.slug;
                    setProfileForm({
                      ...profileForm,
                      name: nextName,
                      slug: wasAutoSlug
                        ? slugify(nextName) || profileForm.slug
                        : profileForm.slug,
                    });
                  }}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jabatan / Gelar Profesional
                </label>
                <input
                  type="text"
                  value={profileForm.roleTitle}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, roleTitle: e.target.value })
                  }
                  placeholder="Senior Technical Advisor"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <FileUploadInput
              label="Foto Profil / Avatar"
              value={profileForm.avatarUrl}
              onChange={(url) => setProfileForm({ ...profileForm, avatarUrl: url })}
              folder="authors"
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Biografi Lengkap
              </label>
              <textarea
                rows={4}
                value={profileForm.bio}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, bio: e.target.value })
                }
                placeholder="Ceritakan pengalaman, latar belakang teknis, dan fokus keahlian Anda..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Keahlian / Spesialisasi (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={profileForm.expertiseText}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, expertiseText: e.target.value })
                }
                placeholder="Insulasi Termal, Silicone Sealant, Perkakas Konstruksi"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Instagram URL
                </label>
                <input
                  type="text"
                  value={profileForm.instagram}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, instagram: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  value={profileForm.linkedin}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, linkedin: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Website / Portofolio
                </label>
                <input
                  type="text"
                  value={profileForm.website}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, website: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Akun & Keamanan Login
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Login *
                  </label>
                  <input
                    type="email"
                    required
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password Saat Ini
                  </label>
                  <input
                    type="password"
                    value={profileForm.currentPassword}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        currentPassword: e.target.value,
                      })
                    }
                    placeholder="Isi jika ganti password"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password Baru (min 6 karakter)
                  </label>
                  <input
                    type="password"
                    value={profileForm.newPassword}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, newPassword: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Building2,
  CalendarDays,
  ExternalLink,
  FileDown,
  FolderTree,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Palette,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
  X,
} from "lucide-react";
import { Author, SiteDatabase } from "@/lib/types";
import { LionEmblem } from "@/components/public/BrandMark";
import { ProductsManager } from "./ProductsManager";
import {
  BrandsManager,
  CategoriesManager,
  PdfCatalogManager,
} from "./CatalogTaxonomyManager";
import {
  AboutManager,
  EventsManager,
  HeroManager,
  TutorialsManager,
} from "./ContentManager";
import {
  ContactsManager,
  InquiriesManager,
} from "./ServiceContactsManager";
import { AdminAccountManager, SettingsManager } from "./SettingsManager";
import { AuthorsManager } from "./AuthorsManager";

type AdminData = Omit<SiteDatabase, "admin" | "authors"> & {
  authors: Omit<Author, "passwordHash">[];
  adminProfile: { name: string; email: string };
};

type TabId =
  | "dashboard"
  | "products"
  | "categories"
  | "brands"
  | "pdf"
  | "hero"
  | "about"
  | "events"
  | "authors"
  | "tutorials"
  | "contacts"
  | "inquiries"
  | "settings"
  | "account";

const MENU_GROUPS: {
  group: string;
  items: { id: TabId; label: string; icon: React.ReactNode }[];
}[] = [
  {
    group: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
    ],
  },
  {
    group: "Katalog & Produk",
    items: [
      {
        id: "products",
        label: "Produk & Varian",
        icon: <Package className="w-4 h-4" />,
      },
      {
        id: "categories",
        label: "Kategori",
        icon: <FolderTree className="w-4 h-4" />,
      },
      {
        id: "brands",
        label: "Brand / Merek",
        icon: <Award className="w-4 h-4" />,
      },
      {
        id: "pdf",
        label: "Katalog PDF",
        icon: <FileDown className="w-4 h-4" />,
      },
    ],
  },
  {
    group: "Konten & Promosi",
    items: [
      {
        id: "hero",
        label: "Hero & Slider",
        icon: <Sparkles className="w-4 h-4" />,
      },
      {
        id: "about",
        label: "Profil & QA",
        icon: <Building2 className="w-4 h-4" />,
      },
      {
        id: "events",
        label: "Artikel",
        icon: <CalendarDays className="w-4 h-4" />,
      },
      {
        id: "authors",
        label: "Akun Penulis",
        icon: <UserCheck className="w-4 h-4" />,
      },
      {
        id: "tutorials",
        label: "Video Tutorial",
        icon: <Video className="w-4 h-4" />,
      },
    ],
  },
  {
    group: "Layanan & Kontak",
    items: [
      {
        id: "contacts",
        label: "Kontak Wilayah",
        icon: <PhoneCall className="w-4 h-4" />,
      },
      {
        id: "inquiries",
        label: "Aduan Pelanggan",
        icon: <Inbox className="w-4 h-4" />,
      },
    ],
  },
  {
    group: "Setup & Pengaturan",
    items: [
      {
        id: "settings",
        label: "Identitas & Font",
        icon: <Palette className="w-4 h-4" />,
      },
      {
        id: "account",
        label: "Akun Admin",
        icon: <ShieldCheck className="w-4 h-4" />,
      },
    ],
  },
];

export function AdminDashboardClient({
  initialData,
}: {
  initialData: AdminData;
}) {
  const router = useRouter();
  const [data, setData] = useState<AdminData>(initialData);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function showToast(type: "ok" | "err", msg: string) {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  }

  async function saveSection(section: string, payload: unknown) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data: payload }),
      });
      const json = (await res.json()) as AdminData & { error?: string };
      if (!res.ok) {
        showToast("err", json.error || "Gagal menyimpan perubahan.");
      } else {
        setData((prev) => ({ ...prev, ...json }));
        showToast("ok", "Perubahan berhasil disimpan.");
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

  const newInquiriesCount = data.inquiries.filter(
    (i) => i.status === "Baru"
  ).length;
  const totalVariants = data.products.reduce(
    (acc, p) => acc + p.variants.length,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-brand-navy text-white flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LionEmblem className="w-8 h-8" />
            <div>
              <div className="font-display font-extrabold text-lg leading-none">
                {data.settings.companyShortName} ADMIN
              </div>
              <div className="text-[10px] text-blue-200 mt-0.5">
                Backoffice Control
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {MENU_GROUPS.map((grp) => (
            <div key={grp.group}>
              <div className="px-3 text-[10px] font-bold uppercase tracking-widest text-blue-300/70 mb-1.5">
                {grp.group}
              </div>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-brand-yellow text-[#001259] font-extrabold shadow-xs"
                          : "text-blue-100/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      {item.id === "inquiries" && newInquiriesCount > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                            active
                              ? "bg-[#001259] text-white"
                              : "bg-brand-yellow text-[#001259]"
                          }`}
                        >
                          {newInquiriesCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-blue-100 hover:bg-white/10"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Lihat Website Publik</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/15"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-sm font-bold text-slate-800">
              Halo, {data.adminProfile.name}
            </span>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline"
          >
            <span>Buka Katalog Publik</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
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

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-extrabold text-brand-navy">
                  Dashboard Backoffice
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Ringkasan seluruh data katalog, konten promosi, dan layanan
                  pelanggan.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Total Produk
                  </div>
                  <div className="font-display text-3xl font-extrabold text-brand-navy mt-1">
                    {data.products.length}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {totalVariants} varian produk
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Kategori & Brand
                  </div>
                  <div className="font-display text-3xl font-extrabold text-brand-navy mt-1">
                    {data.categories.length} / {data.brands.length}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Aktif di katalog
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Artikel & Tutorial
                  </div>
                  <div className="font-display text-3xl font-extrabold text-brand-navy mt-1">
                    {data.events.length} / {data.tutorials.length}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Konten promosi aktif
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
                  <div className="text-xs font-bold text-slate-500 uppercase">
                    Aduan Baru
                  </div>
                  <div className="font-display text-3xl font-extrabold text-amber-600 mt-1">
                    {newInquiriesCount}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Dari total {data.inquiries.length} pesan
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Akses Cepat Setup
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className="text-left rounded-xl border border-slate-200 hover:border-blue-600 p-4 transition-all"
                  >
                    <div className="font-bold text-sm text-brand-navy">
                      Kelola Produk & Harga
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Tambah SKU, atur varian ukuran & harga IDR.
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="text-left rounded-xl border border-slate-200 hover:border-blue-600 p-4 transition-all"
                  >
                    <div className="font-bold text-sm text-brand-navy">
                      Ganti Font & Identitas
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Pilih font pairing, logo, warna & footer.
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inquiries")}
                    className="text-left rounded-xl border border-slate-200 hover:border-blue-600 p-4 transition-all"
                  >
                    <div className="font-bold text-sm text-brand-navy">
                      Cek Aduan Pelanggan
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Tindak lanjuti pesan dari form layanan pelanggan.
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <ProductsManager
              products={data.products}
              brands={data.brands}
              categories={data.categories}
              saving={saving}
              onSaveAll={(next) => saveSection("products", next)}
            />
          )}

          {activeTab === "categories" && (
            <CategoriesManager
              categories={data.categories}
              saving={saving}
              onSave={(next) => saveSection("categories", next)}
            />
          )}

          {activeTab === "brands" && (
            <BrandsManager
              brands={data.brands}
              saving={saving}
              onSave={(next) => saveSection("brands", next)}
            />
          )}

          {activeTab === "pdf" && (
            <PdfCatalogManager
              pdfCatalog={data.settings.pdfCatalog}
              saving={saving}
              onSave={(nextPdf) =>
                saveSection("settings", {
                  ...data.settings,
                  pdfCatalog: nextPdf,
                })
              }
            />
          )}

          {activeTab === "hero" && (
            <HeroManager
              hero={data.hero}
              saving={saving}
              onSave={(next) => saveSection("hero", next)}
            />
          )}

          {activeTab === "about" && (
            <AboutManager
              about={data.about}
              saving={saving}
              onSave={(next) => saveSection("about", next)}
            />
          )}

          {activeTab === "events" && (
            <EventsManager
              events={data.events}
              saving={saving}
              onSave={(next) => saveSection("events", next)}
            />
          )}

          {activeTab === "authors" && (
            <AuthorsManager
              authors={data.authors}
              saving={saving}
              onSave={(next) => saveSection("authors", next)}
            />
          )}

          {activeTab === "tutorials" && (
            <TutorialsManager
              tutorials={data.tutorials}
              saving={saving}
              onSave={(next) => saveSection("tutorials", next)}
            />
          )}

          {activeTab === "contacts" && (
            <ContactsManager
              contacts={data.contacts}
              saving={saving}
              onSave={(next) => saveSection("contacts", next)}
            />
          )}

          {activeTab === "inquiries" && (
            <InquiriesManager
              inquiries={data.inquiries}
              saving={saving}
              onSave={(next) => saveSection("inquiries", next)}
            />
          )}

          {activeTab === "settings" && (
            <SettingsManager
              settings={data.settings}
              saving={saving}
              onSave={(next) => saveSection("settings", next)}
            />
          )}

          {activeTab === "account" && (
            <AdminAccountManager
              adminProfile={data.adminProfile}
              saving={saving}
              onSave={(next) => saveSection("adminProfile", next)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

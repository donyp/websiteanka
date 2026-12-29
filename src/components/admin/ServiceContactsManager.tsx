"use client";

import React, { useState } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import {
  CustomerInquiry,
  InquiryStatus,
  RegionalContact,
} from "@/lib/types";
import { generateId } from "@/lib/format";
import { SectionHeader } from "./AdminShared";

export function ContactsManager({
  contacts,
  onSave,
  saving,
}: {
  contacts: RegionalContact[];
  onSave: (next: RegionalContact[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<RegionalContact[]>(contacts);

  function addItem() {
    setItems([
      ...items,
      {
        id: generateId("cnt"),
        name: "Sales Admin Baru",
        region: "Luar Jakarta",
        role: "Penjualan Wilayah",
        address: "",
        whatsapp: "6281100000000",
        phone: "0210000000",
        email: "sales@smm-tools.co.id",
        order: items.length + 1,
        active: true,
      },
    ]);
  }

  function updateItem(idx: number, patch: Partial<RegionalContact>) {
    setItems(items.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Kontak Sales Wilayah"
        description="Atur kontak Sales Admin, area wilayah, nomor WhatsApp, telepon, dan email."
        saving={saving}
        onSave={() => onSave(items)}
        action={
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 bg-brand-yellow text-[#001259] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kontak</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((c, idx) => (
          <div
            key={c.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-blue-700">
                Kontak #{idx + 1}
              </span>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={c.active}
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
                value={c.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                placeholder="Nama Admin (Sales Admin DK)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                value={c.region}
                onChange={(e) => updateItem(idx, { region: e.target.value })}
                placeholder="Wilayah (Jakarta & Sekitarnya)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <input
              type="text"
              value={c.role}
              onChange={(e) => updateItem(idx, { role: e.target.value })}
              placeholder="Jabatan / Deskripsi"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />

            <textarea
              rows={2}
              value={c.address}
              onChange={(e) => updateItem(idx, { address: e.target.value })}
              placeholder="Alamat Kantor / Gudang"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />

            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={c.whatsapp}
                onChange={(e) => updateItem(idx, { whatsapp: e.target.value })}
                placeholder="WhatsApp (628...)"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={c.phone}
                onChange={(e) => updateItem(idx, { phone: e.target.value })}
                placeholder="Telepon"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                type="email"
                value={c.email}
                onChange={(e) => updateItem(idx, { email: e.target.value })}
                placeholder="Email"
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InquiriesManager({
  inquiries,
  onSave,
  saving,
}: {
  inquiries: CustomerInquiry[];
  onSave: (next: CustomerInquiry[]) => Promise<void>;
  saving: boolean;
}) {
  const [items, setItems] = useState<CustomerInquiry[]>(inquiries);
  const [filterStatus, setFilterStatus] = useState<string>("Semua");

  const filtered =
    filterStatus === "Semua"
      ? items
      : items.filter((i) => i.status === filterStatus);

  function updateItem(id: string, patch: Partial<CustomerInquiry>) {
    setItems(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Aduan & Layanan Pelanggan"
        description="Inbox pesan, keluhan, dan permintaan penawaran dari halaman Layanan Pelanggan."
        saving={saving}
        onSave={() => onSave(items)}
      />

      <div className="flex flex-wrap gap-2">
        {["Semua", "Baru", "Diproses", "Selesai"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilterStatus(st)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              filterStatus === st
                ? "bg-blue-700 text-white"
                : "bg-white border border-slate-200 text-slate-700"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Tidak ada aduan pada status ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{inq.name}</span>
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold">
                      {inq.category}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    WA: {inq.whatsapp || "-"} • Email: {inq.email || "-"} •{" "}
                    {new Date(inq.createdAt).toLocaleString("id-ID")}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      updateItem(inq.id, {
                        status: e.target.value as InquiryStatus,
                      })
                    }
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                      inq.status === "Baru"
                        ? "bg-amber-50 border-amber-200 text-amber-700"
                        : inq.status === "Diproses"
                          ? "bg-blue-50 border-blue-200 text-blue-700"
                          : "bg-emerald-50 border-emerald-200 text-emerald-700"
                    }`}
                  >
                    <option value="Baru">Baru</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setItems(items.filter((x) => x.id !== inq.id))
                    }
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
                {inq.message}
              </p>

              {inq.attachmentUrl && (
                <a
                  href={inq.attachmentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Lihat Lampiran ({inq.attachmentName})</span>
                </a>
              )}

              <input
                type="text"
                value={inq.adminNote}
                onChange={(e) =>
                  updateItem(inq.id, { adminNote: e.target.value })
                }
                placeholder="Catatan internal admin..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

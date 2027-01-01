"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, UploadCloud } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const CATEGORIES = ["Produk", "Pengiriman", "Layanan", "Penawaran", "Lainnya"];

export function CustomerServiceClient() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Produk");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("whatsapp", whatsapp);
      fd.append("email", email);
      fd.append("category", category);
      fd.append("message", message);
      if (file) fd.append("attachment", file);

      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || "Gagal mengirim aduan.");
      } else {
        setSubmitted(true);
        setName("");
        setWhatsapp("");
        setEmail("");
        setCategory("Produk");
        setMessage("");
        setFile(null);
      }
    } catch {
      setError("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ScrollReveal>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-brand-navy">
              Aduan / Pertanyaan Terkirim
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Terima kasih telah menghubungi kami. Tim Layanan Pelanggan telah
              menerima pesan Anda dan akan segera menindaklanjuti.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center gap-2 bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl"
            >
              Kirim Pesan Lainnya
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-brand-navy">
                Formulir Layanan Pelanggan
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Sampaikan kendala produk, pengiriman, atau permintaan penawaran
                secara langsung ke tim kami.
              </p>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap / nama toko"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nomor WhatsApp
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Kategori Aduan *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pesan *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan detail aduan, part number, atau pertanyaan Anda..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Lampiran (Opsional: JPG, PNG, WEBP, atau PDF, maks 4MB)
              </label>
              <label className="flex items-center justify-center gap-2.5 border-2 border-dashed border-slate-200 hover:border-blue-500 rounded-xl p-4 cursor-pointer text-sm text-slate-600 transition-colors">
                <UploadCloud className="w-5 h-5 text-blue-700" />
                <span>
                  {file ? file.name : "Pilih file lampiran..."}
                </span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-[#04218a] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-sm disabled:opacity-50 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Mengirim..." : "Kirim Aduan"}</span>
            </button>
          </form>
        )}
      </div>
      </ScrollReveal>
    </div>
  );
}

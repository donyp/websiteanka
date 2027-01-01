"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { LionEmblem } from "@/components/public/BrandMark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@smm-tools.co.id");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as {
        error?: string;
        redirectTo?: string;
      };
      if (!res.ok) {
        setError(json.error || "Login gagal.");
      } else {
        router.push(json.redirectTo || "/admin");
        router.refresh();
      }
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001259] via-[#04218a] to-[#0c39c7] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-7 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LionEmblem className="w-9 h-9" />
            <div>
              <div className="font-display text-xl font-extrabold text-brand-navy leading-none">
                SMM BACKOFFICE
              </div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                Admin Setup & Content Management
              </div>
            </div>
          </div>
          <Link
            href="/"
            className="text-xs font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Web</span>
          </Link>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Email Admin
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-[#04218a] text-white font-bold text-sm py-3 rounded-xl shadow-sm disabled:opacity-50 transition-all"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? "Memverifikasi..." : "Masuk ke Backoffice"}</span>
          </button>
        </form>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <div>
              <div className="font-bold text-slate-800">Akun Admin:</div>
              <div>
                Email: <code className="font-mono">admin@smm-tools.co.id</code> | Pass:{" "}
                <code className="font-mono">admin123</code>
              </div>
            </div>
            <div>
              <div className="font-bold text-slate-800">Akun Penulis Artikel:</div>
              <div>
                Email: <code className="font-mono">penulis@anka-aksesoris.co.id</code> | Pass:{" "}
                <code className="font-mono">penulis123</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

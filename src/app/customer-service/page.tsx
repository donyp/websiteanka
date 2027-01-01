import React from "react";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { CustomerServiceClient } from "@/components/public/CustomerServiceClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan Pelanggan",
};

export default async function CustomerServicePage() {
  const db = await readDb();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Layanan Pelanggan"
        subtitle="Kami siap membantu menyelesaikan keluhan produk, pengiriman, dan permintaan penawaran Anda."
      />
      <main className="flex-1">
        <CustomerServiceClient />
      </main>
      <Footer settings={db.settings} showPreFooter={false} />
    </div>
  );
}

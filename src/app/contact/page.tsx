import React from "react";
import type { Metadata } from "next";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";
import { ContactClient } from "@/components/public/ContactClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak",
};

export default async function ContactPage() {
  const db = await readDb();
  const activeContacts = db.contacts
    .filter((c) => c.active)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Kontak Wilayah"
        subtitle="Hubungi tim Sales Admin kami sesuai area pengiriman Anda."
      />
      <main className="flex-1">
        <ContactClient contacts={activeContacts} />
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Gift, Plane } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";

export const dynamic = "force-dynamic";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const evt = db.events.find((e) => e.slug === slug && e.active);
  if (!evt) notFound();

  const otherEvents = db.events.filter((e) => e.active && e.id !== evt.id);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar settings={db.settings} />
      <SubpageBanner title={evt.title} subtitle={evt.dateLabel} />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Event</span>
        </Link>

        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <img
            src={evt.imageUrl}
            alt={evt.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
              <Calendar className="w-4 h-4 text-blue-700" />
              <span>Periode Program</span>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1.5">
              {evt.period || evt.dateLabel}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
              <Gift className="w-4 h-4 text-blue-700" />
              <span>Target Reward</span>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1.5">
              {evt.rewardTarget || "-"}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
              <Plane className="w-4 h-4 text-blue-700" />
              <span>Keberangkatan</span>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1.5">
              {evt.departure || "-"}
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none whitespace-pre-line text-slate-700 leading-relaxed text-sm sm:text-base">
          {evt.content}
        </div>

        {otherEvents.length > 0 && (
          <section className="pt-8 border-t border-slate-200">
            <h2 className="font-display text-2xl font-extrabold text-brand-navy mb-5">
              Event Lainnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {otherEvents.map((item) => (
                <Link
                  key={item.id}
                  href={`/events/${item.slug}`}
                  className="group rounded-xl border border-slate-200 hover:border-blue-600 p-5 flex items-center justify-between gap-4 transition-all"
                >
                  <div>
                    <div className="text-xs font-semibold text-blue-700">
                      {item.dateLabel}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-blue-700 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

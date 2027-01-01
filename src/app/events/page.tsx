import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Gift } from "lucide-react";
import { readDb } from "@/lib/db";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { SubpageBanner } from "@/components/public/SubpageBanner";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const db = await readDb();
  const activeEvents = db.events.filter((e) => e.active);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/40">
      <Navbar settings={db.settings} />
      <SubpageBanner
        title="Event & Promo"
        subtitle="Program promo belanja dan reward eksklusif untuk mitra PT Singa Mas Mandiri."
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            Belum ada event aktif saat ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeEvents.map((evt) => (
              <Link
                key={evt.id}
                href={`/events/${evt.slug}`}
                className="group rounded-2xl border border-slate-200 hover:border-blue-600 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                  <img
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                        <Calendar className="w-3.5 h-3.5" />
                        {evt.dateLabel}
                      </span>
                      {evt.period && (
                        <span className="px-2.5 py-0.5 rounded-md bg-[#3d3b6b]/8 text-[#3d3b6b] font-semibold">
                          {evt.period}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-extrabold text-brand-navy group-hover:text-blue-700 transition-colors">
                      {evt.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {evt.summary}
                    </p>
                    {evt.rewardTarget && (
                      <div className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-lg">
                        <Gift className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                        <span>{evt.rewardTarget}</span>
                      </div>
                    )}
                  </div>
                  <div className="pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700">
                    <span>Lihat Detail Program</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer settings={db.settings} showPreFooter />
    </div>
  );
}

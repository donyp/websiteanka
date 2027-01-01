"use client";

import React, { useMemo, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { RegionalContact } from "@/lib/types";
import { ScrollReveal } from "./ScrollReveal";

export function ContactClient({ contacts }: { contacts: RegionalContact[] }) {
  const regions = useMemo(() => {
    const set = new Set<string>();
    contacts.forEach((c) => {
      if (c.region) set.add(c.region);
    });
    return ["Semua", ...Array.from(set)];
  }, [contacts]);

  const [selectedRegion, setSelectedRegion] = useState("Semua");

  const filtered = useMemo(() => {
    if (selectedRegion === "Semua") return contacts;
    return contacts.filter((c) => c.region === selectedRegion);
  }, [contacts, selectedRegion]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Region Tabs */}
      <div className="flex flex-wrap gap-2.5">
        {regions.map((reg) => {
          const active = selectedRegion === reg;
          return (
            <button
              key={reg}
              type="button"
              onClick={() => setSelectedRegion(reg)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                active
                  ? "bg-blue-700 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {reg}
            </button>
          );
        })}
      </div>

      {/* Contact Cards */}
      <ScrollReveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((contact) => (
          <div
            key={contact.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-5"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                {contact.region}
              </span>
              <h2 className="font-display text-2xl font-extrabold text-brand-navy mt-2">
                {contact.name}
              </h2>
              {contact.role && (
                <p className="text-sm font-medium text-slate-500">
                  {contact.role}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-600 bg-slate-50 rounded-xl p-4 border border-slate-100">
              <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
              <span>{contact.address}</span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      </ScrollReveal>
    </div>
  );
}

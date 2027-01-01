"use client";

import React, { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { VideoTutorial } from "@/lib/types";
import { ScrollReveal } from "./ScrollReveal";
import { VideoEmbedPlayer } from "./VideoEmbedPlayer";

export function VideoTutorialsClient({
  tutorials,
}: {
  tutorials: VideoTutorial[];
}) {
  const [activeVideo, setActiveVideo] = useState<VideoTutorial | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  if (tutorials.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
        Belum ada video tutorial tersedia.
      </div>
    );
  }

  return (
    <>
      <ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorials.map((tut) => (
            <button
              key={tut.id}
              type="button"
              onClick={() => setActiveVideo(tut)}
              className="text-left group rounded-2xl border border-slate-200 hover:border-[#3d3b6b]/60 bg-white overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                <img
                  src={tut.thumbnailUrl}
                  alt={tut.title}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white text-[#3d3b6b] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
                <span
                  className={`absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-md text-white ${
                    tut.platform === "Instagram"
                      ? "bg-pink-600"
                      : tut.platform === "TikTok"
                        ? "bg-slate-900"
                        : "bg-red-600"
                  }`}
                >
                  {tut.platform}
                </span>
                {tut.duration && (
                  <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                    {tut.duration}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between w-full">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#3d3b6b] leading-snug line-clamp-2 transition-colors">
                    {tut.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {tut.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#3d3b6b]">
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Putar video</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Embedded Video Popup Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-lightbox-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/20 space-y-4 animate-lightbox-card max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#3d3b6b]/75">
                  <span>{activeVideo.platform}</span>
                  {activeVideo.duration && (
                    <>
                      <span>·</span>
                      <span>{activeVideo.duration}</span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#3d3b6b] leading-snug">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Tutup video"
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <VideoEmbedPlayer
              videoUrl={activeVideo.videoUrl}
              title={activeVideo.title}
              platform={activeVideo.platform}
            />

            {activeVideo.description && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeVideo.description}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

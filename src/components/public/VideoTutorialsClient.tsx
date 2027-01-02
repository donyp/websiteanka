"use client";

import React from "react";
import { VideoTutorial } from "@/lib/types";
import { ScrollReveal } from "./ScrollReveal";
import { getEmbedInfo, VideoEmbedPlayer } from "./VideoEmbedPlayer";

function formatDateId(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
  } catch {
    return "";
  }
}

export function VideoTutorialsClient({
  tutorials,
}: {
  tutorials: VideoTutorial[];
}) {
  if (tutorials.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
        Belum ada video tutorial tersedia.
      </div>
    );
  }

  return (
    <ScrollReveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {tutorials.map((tut) => {
          const info = getEmbedInfo(tut.videoUrl, false);
          const dateStr = formatDateId(tut.createdAt);

          return (
            <article key={tut.id} className="flex flex-col space-y-3">
              <div className="rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 bg-black">
                {info.kind === "unsupported" && tut.thumbnailUrl ? (
                  <div className="relative aspect-video bg-slate-900">
                    <img
                      src={tut.thumbnailUrl}
                      alt={tut.title}
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 bg-black/45 flex items-center justify-center p-4 text-center">
                      <span className="text-xs font-semibold text-white/90 bg-black/60 px-3 py-1.5 rounded-lg">
                        Isi link video {tut.platform} lengkap di backoffice untuk memutar
                      </span>
                    </div>
                  </div>
                ) : (
                  <VideoEmbedPlayer
                    videoUrl={tut.videoUrl}
                    title={tut.title}
                    platform={tut.platform}
                    autoPlay={false}
                    forceVideoAspect
                  />
                )}
              </div>

              <div className="space-y-1 px-0.5">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug line-clamp-2">
                  {tut.title}
                </h2>
                {dateStr && (
                  <div className="text-xs text-slate-500 font-medium">
                    {dateStr}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </ScrollReveal>
  );
}

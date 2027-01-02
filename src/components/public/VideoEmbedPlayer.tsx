"use client";

import React from "react";
import { ExternalLink, Film } from "lucide-react";

export type EmbedInfo =
  | { kind: "iframe"; src: string; aspect: "video" | "portrait" }
  | { kind: "video"; src: string; aspect: "video" }
  | { kind: "unsupported"; url: string };

export function getEmbedInfo(
  rawUrl: string,
  autoPlay = false
): EmbedInfo {
  const url = (rawUrl || "").trim();
  if (!url) return { kind: "unsupported", url: "" };

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: "video", src: url, aspect: "video" };
  }

  const ap = autoPlay ? "1" : "0";

  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();

    // YouTube (watch, shorts, live, youtu.be)
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id) {
        return {
          kind: "iframe",
          src: `https://www.youtube.com/embed/${id}?autoplay=${ap}&rel=0`,
          aspect: "video",
        };
      }
    }
    if (host.endsWith("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) {
        return {
          kind: "iframe",
          src: `https://www.youtube.com/embed/${v}?autoplay=${ap}&rel=0`,
          aspect: "video",
        };
      }
      const parts = u.pathname.split("/").filter(Boolean);
      if (
        (parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") &&
        parts[1]
      ) {
        return {
          kind: "iframe",
          src: `https://www.youtube.com/embed/${parts[1]}?autoplay=${ap}&rel=0`,
          aspect: parts[0] === "shorts" ? "portrait" : "video",
        };
      }
    }

    // TikTok (/video/ID)
    if (host.endsWith("tiktok.com")) {
      const match = u.pathname.match(/\/video\/(\d+)/);
      if (match?.[1]) {
        return {
          kind: "iframe",
          src: `https://www.tiktok.com/embed/v2/${match[1]}`,
          aspect: "portrait",
        };
      }
    }

    // Instagram (/reel/CODE or /p/CODE)
    if (host.endsWith("instagram.com")) {
      const match = u.pathname.match(/\/(reel|p|tv)\/([A-Za-z0-9_-]+)/);
      if (match?.[1] && match?.[2]) {
        return {
          kind: "iframe",
          src: `https://www.instagram.com/${match[1]}/${match[2]}/embed/`,
          aspect: "portrait",
        };
      }
    }
  } catch {
    // URL tidak valid
  }

  return { kind: "unsupported", url };
}

export function VideoEmbedPlayer({
  videoUrl,
  title,
  platform,
  autoPlay = false,
  forceVideoAspect = false,
}: {
  videoUrl: string;
  title: string;
  platform?: string;
  autoPlay?: boolean;
  forceVideoAspect?: boolean;
}) {
  const info = getEmbedInfo(videoUrl, autoPlay);

  if (info.kind === "video") {
    return (
      <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden">
        <video
          src={info.src}
          controls
          autoPlay={autoPlay}
          playsInline
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (info.kind === "iframe") {
    const isPortrait = !forceVideoAspect && info.aspect === "portrait";
    return (
      <div
        className={`w-full bg-black rounded-2xl overflow-hidden mx-auto ${
          isPortrait ? "max-w-[380px] aspect-[9/16] max-h-[72vh]" : "aspect-video"
        }`}
      >
        <iframe
          src={info.src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="w-full aspect-video rounded-2xl bg-[#3d3b6b]/5 border border-[#3d3b6b]/15 flex flex-col items-center justify-center p-6 text-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-[#3d3b6b] text-white flex items-center justify-center">
        <Film className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="space-y-1 max-w-md">
        <div className="font-display text-base font-bold text-[#3d3b6b]">
          URL video {platform || ""} belum mengarah ke link video spesifik
        </div>
        <p className="text-xs text-slate-500">
          Masukkan link lengkap video YouTube, TikTok, Instagram Reel, atau file MP4 di backoffice agar langsung diputar di sini.
        </p>
      </div>
      {info.url && (
        <a
          href={info.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3d3b6b] text-white text-xs font-bold hover:bg-[#32305a] transition-colors"
        >
          <span>Buka Tautan Sumber</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

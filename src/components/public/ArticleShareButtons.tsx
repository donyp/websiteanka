"use client";

import React, { useState } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";

export function ArticleShareButtons({
  title,
  layout = "rail",
}: {
  title: string;
  layout?: "rail" | "horizontal";
}) {
  const [copied, setCopied] = useState(false);

  function getUrl() {
    if (typeof window === "undefined") return "";
    return window.location.href;
  }

  function handleShare(platform: "facebook" | "x" | "linkedin" | "email") {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(title);
    let target = "";
    if (platform === "facebook") {
      target = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    } else if (platform === "x") {
      target = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    } else if (platform === "linkedin") {
      target = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    } else {
      window.location.href = `mailto:?subject=${text}&body=${url}`;
      return;
    }
    window.open(target, "_blank", "noopener,noreferrer,width=600,height=500");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  }

  if (layout === "rail") {
    return (
      <div className="space-y-3">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">
          SHARE ON
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleShare("facebook")}
            aria-label="Bagikan ke Facebook"
            className="h-11 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-blue-700 font-extrabold text-xs transition-colors flex items-center justify-center"
          >
            f
          </button>
          <button
            type="button"
            onClick={() => handleShare("x")}
            aria-label="Bagikan ke X"
            className="h-11 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 font-extrabold text-xs transition-colors flex items-center justify-center"
          >
            X
          </button>
          <button
            type="button"
            onClick={() => handleShare("linkedin")}
            aria-label="Bagikan ke LinkedIn"
            className="h-11 rounded-lg bg-slate-100 hover:bg-blue-700 hover:text-white text-blue-800 font-extrabold text-xs transition-colors flex items-center justify-center"
          >
            in
          </button>
          <button
            type="button"
            onClick={() => handleShare("email")}
            aria-label="Bagikan via Email"
            className="h-11 rounded-lg bg-slate-100 hover:bg-[#3d3b6b] hover:text-white text-slate-700 transition-colors flex items-center justify-center"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Salin tautan artikel"
            className="col-span-2 h-10 rounded-lg bg-slate-100 hover:bg-[#3d3b6b] hover:text-white text-slate-700 text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Salin Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-4 border-y border-slate-200">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>SHARE ON</span>
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleShare("facebook")}
          className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-bold transition-colors"
        >
          Share on Facebook
        </button>
        <button
          type="button"
          onClick={() => handleShare("x")}
          className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 text-xs font-bold transition-colors"
        >
          Share on X
        </button>
        <button
          type="button"
          onClick={() => handleShare("linkedin")}
          className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-blue-700 hover:text-white text-slate-700 text-xs font-bold transition-colors"
        >
          LinkedIn
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-[#3d3b6b] hover:text-white text-slate-700 text-xs font-bold transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
              <span>Tersalin!</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Salin Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

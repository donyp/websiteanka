import React from "react";
import { Brand } from "@/lib/types";

export function LionEmblem({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6L38 14L48 11L46 21L56 26L49 34L54 44L43 45L39 56L32 49L25 56L21 45L10 44L15 34L8 26L18 21L16 11L26 14L32 6Z"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="#F97316"
        fillOpacity="0.14"
      />
      <path
        d="M23 26L28 29M41 26L36 29M32 31V39M26 42C28 44 36 44 38 42"
        stroke="#F97316"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="26" cy="30" r="2" fill="#F97316" />
      <circle cx="38" cy="30" r="2" fill="#F97316" />
    </svg>
  );
}

export function BrandLogoTile({ brand }: { brand: Brand }) {
  if (brand.logoUrl) {
    return (
      <img
        src={brand.logoUrl}
        alt={brand.name}
        className="max-h-12 w-auto object-contain mx-auto"
      />
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center select-none">
      <div className="flex items-center gap-1.5">
        <span
          className="inline-block w-2.5 h-5 rounded-sm"
          style={{ backgroundColor: brand.accentColor }}
        />
        <span
          className="font-display font-extrabold tracking-tight text-lg sm:text-xl leading-none uppercase"
          style={{ color: brand.primaryColor }}
        >
          {brand.name}
        </span>
      </div>
      {brand.tagline && (
        <span className="mt-1 text-[9px] font-semibold tracking-widest text-slate-500 uppercase">
          {brand.tagline}
        </span>
      )}
    </div>
  );
}

import React from "react";

export function SubpageBanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-brand-navy text-white pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 hero-dot-grid pointer-events-none opacity-60" />
      <div className="relative max-w-7xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-blue-100/85 max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealVariant = "up" | "left" | "right" | "zoom" | "clip";

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: "opacity-0 translate-y-7 scale-[0.97] blur-[3px]",
  left: "opacity-0 -translate-x-7 scale-[0.98]",
  right: "opacity-0 translate-x-7 scale-[0.98]",
  zoom: "opacity-0 scale-90 blur-[2px]",
  clip: "opacity-0 translate-y-4 [clip-path:inset(0_0_24%_0)]",
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  up: "opacity-100 translate-y-0 scale-100 blur-0",
  left: "opacity-100 translate-x-0 scale-100",
  right: "opacity-100 translate-x-0 scale-100",
  zoom: "opacity-100 scale-100 blur-0",
  clip: "opacity-100 translate-y-0 [clip-path:inset(0_0_0_0)]",
};

export function ScrollReveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? VISIBLE_CLASSES[variant] : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealVariant = "up" | "left" | "right" | "zoom" | "clip";

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: "opacity-0 [transform:translate3d(0,28px,0)_scale(0.985)]",
  left: "opacity-0 [transform:translate3d(-28px,0,0)_scale(0.99)]",
  right: "opacity-0 [transform:translate3d(28px,0,0)_scale(0.99)]",
  zoom: "opacity-0 [transform:translate3d(0,14px,0)_scale(0.95)]",
  clip: "opacity-0 [transform:translate3d(0,20px,0)] [clip-path:inset(0_0_18%_0)]",
};

const VISIBLE_CLASSES: Record<RevealVariant, string> = {
  up: "opacity-100 [transform:translate3d(0,0,0)_scale(1)]",
  left: "opacity-100 [transform:translate3d(0,0,0)_scale(1)]",
  right: "opacity-100 [transform:translate3d(0,0,0)_scale(1)]",
  zoom: "opacity-100 [transform:translate3d(0,0,0)_scale(1)]",
  clip: "opacity-100 [transform:translate3d(0,0,0)] [clip-path:inset(0_0_0_0)]",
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
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform,clip-path] duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        visible ? VISIBLE_CLASSES[variant] : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

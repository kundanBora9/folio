"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Abstract hero composition: flowing amethyst and violet shapes with thin
 * cyan and electric-blue rim strokes. Pure CSS gradients + one inline SVG,
 * no images. Each layer drifts slowly (transform only); an IntersectionObserver
 * pauses the drift while the hero is off-screen, and the global reduced-motion
 * rule makes it static.
 */
export function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete el.dataset.paused;
      else el.dataset.paused = "";
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const drift = (vars: Record<string, string>) => vars as CSSProperties;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      // Radial mask feathers every edge so the composition never shows a hard boundary.
      className="hero-art relative h-full w-full opacity-40 [mask-image:radial-gradient(ellipse_52%_52%_at_52%_46%,black_25%,transparent_72%)] dark:opacity-100"
    >
      {/* Deep amethyst body */}
      <div
        data-drift
        className="absolute left-[8%] top-[14%] h-[70%] w-[62%] rounded-full blur-[40px]"
        style={{
          background: "radial-gradient(closest-side, color-mix(in oklab, var(--brand-deep) 90%, transparent), transparent)",
          ...drift({ "--drift-time": "26s", "--dx0": "-4%", "--dx1": "5%", "--dy1": "4%", "--r1": "8deg" }),
        }}
      />
      {/* Mid violet shape, offset right */}
      <div
        data-drift
        className="absolute right-[6%] top-[22%] h-[52%] w-[46%] rounded-full blur-[36px]"
        style={{
          background: "radial-gradient(closest-side, color-mix(in oklab, var(--violet) 75%, transparent), transparent)",
          ...drift({ "--drift-time": "21s", "--dx0": "3%", "--dx1": "-5%", "--dy0": "2%", "--dy1": "-3%", "--r1": "-10deg", "--s1": "1.1" }),
        }}
      />
      {/* Faint electric-blue rim haze along the violet edge */}
      <div
        data-drift
        className="absolute right-[14%] top-[30%] h-[30%] w-[22%] rounded-full blur-[48px]"
        style={{
          background: "radial-gradient(closest-side, color-mix(in oklab, var(--glow-blue) 22%, transparent), transparent)",
          ...drift({ "--drift-time": "17s", "--dx1": "-8%", "--dy1": "6%" }),
        }}
      />

      {/* Flowing ribbons: soft filled shape plus thin cyan/blue/lavender rim lines */}
      <svg
        data-drift
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={drift({ "--drift-time": "30s", "--dx0": "-2%", "--dx1": "2%", "--dy0": "1%", "--dy1": "-2%", "--r1": "2deg" })}
      >
        <defs>
          <linearGradient id="ha-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand-deep)" stopOpacity="0" />
            <stop offset="0.45" stopColor="var(--brand-deep)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--violet)" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="ha-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--accent-base)" stopOpacity="0" />
            <stop offset="0.55" stopColor="var(--accent-base)" stopOpacity="0.75" />
            <stop offset="1" stopColor="var(--accent-base)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ha-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--glow-blue)" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--glow-blue)" stopOpacity="0.45" />
            <stop offset="1" stopColor="var(--glow-blue)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ha-lav" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--lavender)" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--lavender)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--lavender)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M120 560 C 340 360, 560 640, 780 420 S 1120 260, 1220 360 L 1220 800 L 120 800 Z" fill="url(#ha-fill)" />
        <path d="M120 560 C 340 360, 560 640, 780 420 S 1120 260, 1220 360" fill="none" stroke="url(#ha-cyan)" strokeWidth="1.4" />
        <path d="M60 470 C 320 300, 600 560, 840 340 S 1140 200, 1240 280" fill="none" stroke="url(#ha-blue)" strokeWidth="1" />
        <path d="M200 640 C 420 480, 640 700, 900 520 S 1160 420, 1240 470" fill="none" stroke="url(#ha-lav)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

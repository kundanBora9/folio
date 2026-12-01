"use client";

import { useRef } from "react";
import type { Testimonial } from "@/lib/project-types";
import { Reveal } from "@/components/motion/Reveal";
import { AccentHeading } from "@/components/ui/AccentHeading";

/**
 * Scroll-snap slider: native swipe on touch, arrow buttons on desktop.
 * Renders nothing when there are no testimonials (placeholders are
 * stripped from production builds in lib/content.ts).
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  if (items.length === 0) return null;

  function step(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section aria-labelledby="testimonials-title" className="wrap mt-32">
      <div className="flex items-end justify-between gap-6">
        <AccentHeading id="testimonials-title" text="What clients say" accent="clients" className="text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]" />
        {items.length > 1 && (
          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => step(dir)}
                aria-label={dir < 0 ? "Previous testimonial" : "Next testimonial"}
                className="grid size-11 place-items-center rounded-full border border-line text-heading transition-colors hover:border-heading"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 ${dir < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>

      <Reveal>
      <ul
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]"
      >
        {items.map((t, i) => (
          <li
            key={i}
            className="edge w-[min(100%,36rem)] shrink-0 snap-start rounded-[var(--radius-lg)] bg-surface p-8 md:p-10"
          >
            <figure>
              <blockquote className="font-display text-[clamp(1.6rem,1.2rem+1vw,2.1rem)] leading-tight tracking-[-0.01em] text-heading">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="block text-heading">{t.name}</span>
                <span className="text-muted">{t.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}

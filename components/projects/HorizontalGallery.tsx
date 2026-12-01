"use client";

import { useRef } from "react";
import type { Project } from "@/lib/project-types";
import { gsap, MQ, useGSAP } from "@/lib/animation/gsap";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { AccentHeading } from "@/components/ui/AccentHeading";

/**
 * "More live sites": on desktop with full motion the section pins and the
 * track scrolls sideways as you scroll down, with a progress bar. Everywhere
 * else (mobile, touch, reduced motion, no JS) it's a native swipe list with
 * scroll snapping, so nothing depends on the animation.
 */
export function HorizontalGallery({ projects, categoryNames }: { projects: Project[]; categoryNames: Record<string, string> }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const vp = viewport.current!;
        const list = track.current!;
        vp.dataset.pinned = "";
        const distance = () => Math.max(0, list.scrollWidth - vp.clientWidth);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(list, { x: () => -distance(), ease: "none" }, 0).fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        return () => {
          delete vp.dataset.pinned;
        };
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    // The outer div is what React mounts/unmounts. ScrollTrigger wraps the pinned
    // <section> in a pin-spacer, which would otherwise confuse React's DOM removal.
    <div className="mt-32">
    <section ref={section} aria-labelledby="gallery-title" className="flex min-h-svh flex-col justify-center overflow-hidden py-16 lg:py-0">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <AccentHeading id="gallery-title" text="More live sites" accent="live" className="text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]" />
        <p className="label text-muted">
          {projects.length} more websites. <span className="hidden lg:inline">Keep scrolling.</span>
          <span className="lg:hidden">Swipe to see them all.</span>
        </p>
      </div>

      <div
        ref={viewport}
        className="mt-12 overflow-x-auto overscroll-x-contain [contain:paint] [scrollbar-width:none] data-[pinned]:overflow-visible"
      >
        <ul
          ref={track}
          className="flex w-max snap-x snap-mandatory gap-6 px-[max(1.25rem,calc((100vw-82rem)/2+3rem))] pb-2"
        >
          {projects.map((p) => (
            <li key={p.slug} className="w-[min(80vw,26rem)] shrink-0 snap-start">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <ProjectThumb project={p} sizes="26rem" />
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-display text-[1.75rem] leading-none tracking-[-0.01em] text-heading">{p.name}</span>
                  <span className="label shrink-0 text-muted">{categoryNames[p.category]}</span>
                </span>
                <span className="mt-1 block text-sm text-text">
                  {p.kind}
                  <span className="sr-only"> (opens {p.name} in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-10 hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-line">
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </section>
    </div>
  );
}

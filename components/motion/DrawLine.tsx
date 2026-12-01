"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/animation/gsap";

/**
 * A line that draws itself as you scroll through `trigger` (defaults to its parent).
 * Horizontal lines scale from the left, vertical ones from the top. Without
 * motion it is simply drawn.
 */
export function DrawLine({ axis = "x", className = "" }: { axis?: "x" | "y"; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const prop = axis === "x" ? "scaleX" : "scaleY";
        gsap.fromTo(
          el,
          { [prop]: 0 },
          {
            [prop]: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: axis === "x" ? "top 85%" : "top 70%",
              end: axis === "x" ? "top 45%" : "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-draw={axis}
      className={`pointer-events-none absolute block bg-accent ${axis === "x" ? "origin-left" : "origin-top"} ${className}`}
    />
  );
}

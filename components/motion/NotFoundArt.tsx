"use client";

import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

/**
 * 404 headline: the letters drop in and land with a bounce, then the full stop
 * (a cyan dot) keeps hopping. The loop pauses when the tab is hidden because
 * GSAP runs on requestAnimationFrame. Static under reduced motion.
 */
export function NotFoundArt() {
  const ref = useRef<HTMLHeadingElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el.querySelector("[data-word]"), { type: "chars", aria: "hidden" });
        gsap.set(el, { opacity: 1 });
        const tl = gsap.timeline({ paused: true });
        tl.from(split.chars, {
          yPercent: -160,
          rotate: () => gsap.utils.random(-25, 25),
          opacity: 0,
          duration: 1.1,
          ease: "bounce.out",
          stagger: 0.06,
        })
          .from(dot.current, { scale: 0, duration: 0.4, ease: "back.out(3)" }, "-=0.3")
          .to(dot.current, { y: "-0.35em", duration: 0.45, ease: "power2.out", yoyo: true, repeat: -1, repeatDelay: 0.6 });
        const cancel = whenIntroReady(() => tl.play());
        return () => {
          cancel();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <h1 ref={ref} data-split="" aria-label="Not found" className="display mt-6">
      <span data-word>
        Not <em className="accent-word">found</em>
      </span>
      <span ref={dot} aria-hidden="true" className="ml-[0.04em] inline-block size-[0.16em] rounded-full bg-accent align-baseline" />
    </h1>
  );
}

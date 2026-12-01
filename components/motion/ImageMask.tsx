"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

/**
 * Clip-path reveal from the bottom up, while the content inside eases down
 * from a slight zoom. Animates clip-path and transform only.
 */
export function ImageMask({ children, className = "", intro = false }: { children: ReactNode; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ paused: true, defaults: { duration: 1.3, ease: "expo.out" } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }).fromTo(
          el.firstElementChild,
          { scale: 1.12 },
          { scale: 1, clearProps: "transform" },
          0,
        );
        const play = () => tl.play();
        const cancel = intro ? whenIntroReady(play) : undefined;
        const trigger = intro ? undefined : ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: play });
        return () => {
          cancel?.();
          trigger?.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-mask="" className={className}>
      {children}
    </div>
  );
}

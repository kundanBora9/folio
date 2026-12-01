"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Extra delay in seconds */
  delay?: number;
  /** Start distance in px */
  y?: number;
  /** Part of the page intro: plays when the preloader/transition leaves instead of on scroll */
  intro?: boolean;
};

/**
 * Fade + rise when the element scrolls into view (or with the page intro).
 * The hidden state comes from CSS (`.motion [data-reveal]`), so without JS or
 * with reduced motion the content is simply visible.
 */
export function Reveal({ children, as: Tag = "div", className, id, delay = 0, y = 28, intro = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Intro reveals move only: they stay painted under the preloader/transition
        // cover, so they still count for LCP at first paint instead of after the intro.
        const from = intro ? { y } : { opacity: 0, y };
        const to = intro ? { y: 0 } : { opacity: 1, y: 0 };
        const tween = gsap.fromTo(el, from, { ...to, delay, duration: 1, paused: true });
        const play = () => tween.play();
        const cancel = intro ? whenIntroReady(play) : undefined;
        const trigger = intro ? undefined : ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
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
    <Tag ref={ref} id={id} data-reveal={intro ? "intro" : ""} className={className}>
      {children}
    </Tag>
  );
}

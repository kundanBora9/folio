"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

type Props = {
  children: ReactNode;
  /** The wrapper is usually the list or grid itself, e.g. as="ul" */
  as?: ElementType;
  className?: string;
  each?: number;
  y?: number;
  intro?: boolean;
  delay?: number;
  "aria-label"?: string;
  role?: string;
};

/** Direct children fade and rise one after another when the group enters the viewport. */
export function Stagger({ children, as: Tag = "div", className, each = 0.08, y = 32, intro = false, delay = 0, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const items = Array.from(el.children);
        // Intro groups move only (see Reveal): painted under the cover for LCP.
        const tween = gsap.fromTo(
          items,
          intro ? { y } : { opacity: 0, y },
          { ...(intro ? {} : { opacity: 1 }), y: 0, duration: 0.9, stagger: each, delay, paused: true, clearProps: "transform" },
        );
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
    <Tag ref={ref} data-stagger={intro ? "intro" : ""} className={className} {...rest}>
      {children}
    </Tag>
  );
}

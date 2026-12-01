"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, SplitText, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** "lines" for paragraphs and long headings, "chars" for short display names */
  by?: "lines" | "chars";
  /** Part of the page intro: plays when the preloader/transition leaves instead of on scroll */
  intro?: boolean;
  delay?: number;
};

/**
 * Masked split-text reveal: each line (or character) rises out of its own mask.
 * GSAP SplitText with autoSplit re-splits after web fonts load and on resize,
 * and `aria: "auto"` keeps the heading readable as one string by screen readers.
 */
export function SplitHeading({ children, as: Tag = "h2", className, id, by = "lines", intro = false, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        let started = false;
        let current: gsap.core.Tween | null = null;

        const split = SplitText.create(el, {
          type: by === "chars" ? "lines,chars" : "lines",
          mask: "lines",
          autoSplit: true,
          // Line splits keep whole words, so screen readers read them normally ("none").
          // Char splits get an aria-label, which is only valid on headings.
          aria: by === "chars" ? "auto" : "none",
          onSplit(self) {
            gsap.set(el, { opacity: 1 });
            current = gsap.from(by === "chars" ? self.chars : self.lines, {
              yPercent: 115,
              rotate: by === "chars" ? 6 : 0,
              duration: by === "chars" ? 1.1 : 1,
              stagger: by === "chars" ? 0.035 : 0.09,
              ease: "expo.out",
              delay,
              paused: true,
            });
            // A re-split (resize, font load) after the reveal jumps straight to the end state.
            if (started) current.progress(1);
            return current;
          },
        });

        const play = () => {
          started = true;
          current?.play();
        };
        const cancel = intro ? whenIntroReady(play) : undefined;
        const trigger = intro
          ? undefined
          : ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });

        return () => {
          cancel?.();
          trigger?.kill();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-split="" className={className}>
      {children}
    </Tag>
  );
}

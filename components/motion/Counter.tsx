"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { whenIntroReady } from "@/lib/animation/intro";

/**
 * Counts up to a display value like "10+", "2,300+" or "3.5M+" when visible,
 * keeping the prefix/suffix and number formatting. The server renders the final
 * value, so no-JS and reduced-motion users see the real number immediately.
 * Years (e.g. "2016") are left alone: counting up to a year reads oddly.
 */
export function Counter({ value, className, intro = false }: { value: string; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const match = value.match(/^(\D*)([\d,.]+)(.*)$/);
      if (!el || !match) return;
      const [, prefix, numberText, suffix] = match;
      const target = Number(numberText.replace(/,/g, ""));
      const isYear = suffix === "" && prefix === "" && /^\d{4}$/.test(numberText) && target > 1900;
      if (Number.isNaN(target) || isYear) return;

      const decimals = numberText.includes(".") ? numberText.split(".")[1].length : 0;
      const grouped = numberText.includes(",");
      const format = (n: number) =>
        prefix +
        n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped }) +
        suffix;

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const state = { n: 0 };
        el.textContent = format(0);
        const tween = gsap.to(state, {
          n: target,
          duration: 1.6,
          ease: "power2.out",
          paused: true,
          onUpdate: () => {
            el.textContent = format(state.n);
          },
        });
        const play = () => tween.play();
        const cancel = intro ? whenIntroReady(play) : undefined;
        const trigger = intro ? undefined : ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: play });
        return () => {
          cancel?.();
          trigger?.kill();
          el.textContent = value;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value], scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

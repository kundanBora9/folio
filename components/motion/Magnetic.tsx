"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/animation/gsap";

/**
 * Pulls its child gently toward the pointer (limited by `strength`) and eases
 * back with a soft elastic return. Fine pointers and full motion only.
 */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const target = el?.firstElementChild as HTMLElement | null;
      if (!el || !target) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.finePointer, () => {
        const x = gsap.quickTo(target, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(target, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * strength);
          y((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const leave = () => gsap.to(target, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={`inline-block p-2 -m-2 ${className}`}>
      {children}
    </span>
  );
}

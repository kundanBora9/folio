"use client";

import type Lenis from "lenis";

/*
  Shared handle to the Lenis instance so any component (back-to-top, menus,
  the preloader) can scroll or pause without prop drilling. Every helper falls
  back to native scrolling when Lenis is off (touch devices, reduced motion).
*/
let lenis: Lenis | null = null;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export function scrollToTarget(target: number | string | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) {
  if (lenis) {
    lenis.scrollTo(target, { immediate: opts.immediate, offset: opts.offset ?? 0, duration: 1.1 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = opts.immediate || reduce ? "auto" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target, behavior });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior, block: "start" });
  }
}

/** Pause smooth scrolling (preloader, open menus). Native scroll locking is handled by the caller. */
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

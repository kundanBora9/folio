"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger } from "@/lib/animation/gsap";
import { dispatchIntro, resetIntro } from "@/lib/animation/intro";
import { scrollToTarget, setLenis, startScroll, stopScroll } from "@/lib/animation/scroll";

declare global {
  interface Window {
    __animReady?: boolean;
  }
}

// The CSS counter takes 0.9s to reach 100%; exit just after it lands.
const PRELOADER_MIN_MS = 950;
// Page transition: the preloader's two halves close on the cyan seam, then split open.
const CLOSE = 0.5;
const OPEN = 0.6;

/** Label shown on the transition curtain: "/services" → "Services", "/projects/x" → "Projects". */
function pageLabel(pathname: string) {
  const seg = pathname.split("/").filter(Boolean)[0];
  return seg ? seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " ") : "Home";
}

/**
 * Site-wide motion: Lenis smooth scroll synced to ScrollTrigger, the first-visit
 * preloader exit, and page transitions.
 *
 * Transitions: one capture-phase click listener catches internal links and
 * calls preventDefault. next/link still runs any onClick (e.g. closing the
 * menu) but skips its own navigation for prevented clicks, so we wipe the
 * overlay in, router.push(), wait for the new pathname, then wipe out.
 * Back/forward, deep links, hash links, external links, modified clicks,
 * downloads and reduced motion all use normal navigation.
 */
export function AnimationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<{ href: string; timeout: number } | null>(null);

  // ---- Lenis, fonts, preloader ------------------------------------------
  useEffect(() => {
    window.__animReady = true;
    const root = document.documentElement;
    const motion = window.matchMedia(MQ.motion).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    if (motion && !coarse) {
      lenis = new Lenis({ autoRaf: false, anchors: { offset: -96 }, lerp: 0.11 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Recalculate trigger positions once fonts and late layout have settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Preloader: stays up for a minimum time, then curtain-wipes away.
    let exitTimer = 0;
    if (root.classList.contains("is-preloading")) {
      stopScroll();
      const elapsed = performance.now();
      exitTimer = window.setTimeout(exitPreloader, Math.max(0, PRELOADER_MIN_MS - elapsed));
    }

    return () => {
      window.clearTimeout(exitTimer);
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  // ---- Click interception for page transitions ----------------------------
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!window.matchMedia(MQ.motion).matches) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // Same page (including hash-only links): let Lenis / the browser handle it.
      if (url.pathname === location.pathname && url.search === location.search) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files such as the CV

      e.preventDefault();
      if (pending.current) return;
      const href = url.pathname + url.search + url.hash;
      // Safety: never leave the overlay up if the route never changes.
      const timeout = window.setTimeout(() => finishTransition(pending, overlay.current), 3000);
      pending.current = { href, timeout };
      resetIntro();
      document.documentElement.classList.add("is-transitioning");
      stopScroll();
      closeCurtain(overlay.current, pageLabel(url.pathname), () => router.push(href));
    };
    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  // ---- New route rendered ---------------------------------------------------
  useEffect(() => {
    if (pending.current) {
      finishTransition(pending, overlay.current);
    } else {
      // Back/forward or first render: just re-measure.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [pathname]);

  return (
    <>
      {children}
      {/* Transition curtain: same halves, seam and type as the preloader.
          Hidden while idle; made visible only for the duration of a transition.
          No inline or Tailwind translate-* transforms on the parts (Tailwind v4 uses the
          separate CSS `translate` property): they would stack with GSAP's transforms.
          closeCurtain() sets every starting value. */}
      <div
        ref={overlay}
        aria-hidden="true"
        style={{ visibility: "hidden" }}
        className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      >
        <span data-t-half className="pre-half absolute inset-y-0 left-0 w-1/2" />
        <span data-t-half className="pre-half pre-half-right absolute inset-y-0 right-0 w-1/2" />
        <span data-t-seam className="pre-seam absolute inset-y-0 left-[calc(50%-0.5px)] w-px" />
        <div className="wrap relative flex h-full flex-col justify-end pb-[10vh]">
          <p data-t-label className="display text-on-dark!" />
        </div>
      </div>
    </>
  );
}

function curtainParts(overlay: HTMLDivElement) {
  return {
    halves: overlay.querySelectorAll<HTMLElement>("[data-t-half]"),
    seam: overlay.querySelector<HTMLElement>("[data-t-seam]"),
    label: overlay.querySelector<HTMLElement>("[data-t-label]"),
  };
}

/** First half of a page transition: the halves close in from the sides onto the seam. */
function closeCurtain(overlay: HTMLDivElement | null, text: string, onClosed: () => void) {
  if (!overlay) return onClosed();
  const { halves, seam, label } = curtainParts(overlay);
  if (label) label.textContent = text;
  gsap.killTweensOf([overlay, ...halves, seam, label]);
  gsap.set(overlay, { visibility: "visible" });
  gsap
    .timeline({ onComplete: onClosed })
    .fromTo(halves[0], { xPercent: -100 }, { xPercent: 0, duration: CLOSE, ease: "expo.inOut" })
    .fromTo(halves[1], { xPercent: 100 }, { xPercent: 0, duration: CLOSE, ease: "expo.inOut" }, "<")
    .fromTo(seam, { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: CLOSE * 0.8, ease: "power3.inOut" }, "<0.15")
    .fromTo(label, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, "-=0.25");
}

/** Second half of a page transition: jump to the top, re-measure, split the curtain open. */
function finishTransition(
  pending: { current: { href: string; timeout: number } | null },
  overlay: HTMLDivElement | null,
) {
  const current = pending.current;
  if (!current) return;
  window.clearTimeout(current.timeout);
  pending.current = null;
  scrollToTarget(0, { immediate: true });
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    document.documentElement.classList.remove("is-transitioning");
    dispatchIntro();
    startScroll();
    if (!overlay) return;
    const { halves, seam, label } = curtainParts(overlay);
    // Same exit as the preloader: content lifts, seam fades, halves split apart.
    gsap
      .timeline({ onComplete: () => gsap.set(overlay, { visibility: "hidden" }) })
      .to(label, { y: -24, opacity: 0, duration: 0.3, ease: "power2.in" })
      .to(seam, { opacity: 0, duration: 0.3, ease: "power2.in" }, "<")
      .to(halves[0], { xPercent: -100, duration: OPEN, ease: "expo.inOut" }, "<0.1")
      .to(halves[1], { xPercent: 100, duration: OPEN, ease: "expo.inOut" }, "<");
  });
}

/** Curtain exit for the first-visit preloader, then start the page intro. */
function exitPreloader() {
  const root = document.documentElement;
  const pre = document.getElementById("preloader");
  const done = () => {
    root.classList.remove("is-preloading");
    try {
      sessionStorage.setItem("kb-preloaded", "1");
    } catch {
      /* private mode */
    }
    startScroll();
  };
  if (!pre) return done();
  // The preloader is React-rendered, so it is hidden (class removed), never detached.
  const tl = gsap.timeline({ onComplete: done });
  // Content lifts away and the seam fades, then the two halves split apart
  // while the hero intro starts underneath.
  const halves = pre.querySelectorAll("[data-pre-half]");
  tl.to(pre.querySelector("[data-pre-content]"), { y: -24, opacity: 0, duration: 0.35, ease: "power2.in" })
    .to(pre.querySelector("[data-pre-seam]"), { opacity: 0, duration: 0.35, ease: "power2.in" }, "-=0.1")
    .add(dispatchIntro, "<")
    .to(halves[0], { xPercent: -100, duration: 0.65, ease: "expo.inOut" }, "<")
    .to(halves[1], { xPercent: 100, duration: 0.65, ease: "expo.inOut" }, "<");
}

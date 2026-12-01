"use client";

import { scrollToTarget } from "@/lib/animation/scroll";

export function BackToTop() {
  function toTop() {
    scrollToTarget(0);
    // Move focus back to the top so keyboard users continue from there.
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      className="group label inline-flex items-center gap-2 text-text transition-colors hover:text-heading"
    >
      Back to top
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full border border-line transition-[transform,border-color] duration-300 group-hover:-translate-y-1 group-hover:border-heading"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
        </svg>
      </span>
    </button>
  );
}

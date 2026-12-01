"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

// The theme lives on <html data-theme>. Watching that attribute keeps every
// toggle instance in sync without extra state or context.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    const root = document.documentElement;
    // Fade colours across the whole page instead of snapping (skipped for reduced motion).
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-anim");
      window.setTimeout(() => root.classList.remove("theme-anim"), 500);
    }
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just won't persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`group relative grid size-10 place-items-center edge rounded-full text-heading transition-colors duration-300 hover:text-accent ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-[18px] transition-transform duration-500 ease-[var(--ease-out)] group-hover:rotate-45"
      >
        {/* Half-filled disc: the filled half flips side with the theme */}
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d={theme === "dark" ? "M12 3.75a8.25 8.25 0 0 1 0 16.5Z" : "M12 3.75a8.25 8.25 0 0 0 0 16.5Z"}
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

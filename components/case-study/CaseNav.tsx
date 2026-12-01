"use client";

import { useEffect, useState } from "react";

/**
 * Sticky side navigation with scroll-spy. An IntersectionObserver marks the
 * section nearest the top third of the viewport as active (no scroll handlers).
 * Phase 4 swaps the jump for a smooth Lenis scroll.
 */
export function CaseNav({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Case study sections" className="sticky top-[calc(var(--header-h)+2rem)]">
      <ol className="space-y-1 border-l border-line">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors duration-300 hover:text-heading aria-[current=location]:border-accent aria-[current=location]:text-heading"
            >
              <span className="w-5 tabular-nums text-xs leading-5">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

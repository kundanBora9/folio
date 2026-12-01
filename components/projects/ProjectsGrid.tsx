"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Flip } from "gsap/Flip";
import type { CategoryId, Project } from "@/lib/project-types";
import { gsap, MQ } from "@/lib/animation/gsap";
import { ProjectCard } from "@/components/projects/ProjectCard";

// Flip is only needed here, so it's registered (and bundled) with this page only.
gsap.registerPlugin(Flip);

type Filter = CategoryId | "all";

// ?category= from the URL, kept in sync with back/forward. The server snapshot is "all".
const subscribeToUrl = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const categoryFromUrl = () => new URLSearchParams(window.location.search).get("category") ?? "all";

/**
 * Filterable grid. Every card stays in the DOM and non-matching ones get
 * `hidden`, so GSAP Flip can animate cards leaving, entering and re-flowing.
 * The active filter is mirrored in `?category=` so filtered views can be shared.
 */
export function ProjectsGrid({
  projects,
  categories,
}: {
  projects: Project[];
  categories: { id: CategoryId; label: string }[];
}) {
  const urlCategory = useSyncExternalStore(subscribeToUrl, categoryFromUrl, () => "all");
  const [chosen, setChosen] = useState<Filter | null>(null);
  // A click wins; otherwise use a valid ?category= value.
  const filter: Filter =
    chosen ?? (categories.some((c) => c.id === urlCategory) ? (urlCategory as CategoryId) : "all");
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const labelFor = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
  const matches = (p: Project) => filter === "all" || p.category === filter;
  const visibleCount = projects.filter(matches).length;

  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: projects.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: projects.filter((p) => p.category === c.id).length,
    })),
  ];

  function choose(next: Filter) {
    if (next === filter) return;
    if (grid.current && window.matchMedia(MQ.motion).matches) {
      flipState.current = Flip.getState(grid.current.children);
    }
    setChosen(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(window.history.state, "", url);
  }

  // After React has applied the new `hidden` attributes, animate from the saved state.
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !grid.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: grid.current.children,
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }),
    });
  }, [filter]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={filter === o.id}
            onClick={() => choose(o.id)}
            className="ui-type inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-text transition-[color,background-color,border-color,transform] duration-300 hover:border-heading hover:text-heading active:scale-95 aria-pressed:border-accent-fill aria-pressed:bg-accent-fill aria-pressed:text-on-accent"
          >
            {o.label}
            <span className="text-xs opacity-70">{o.count}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleCount} {visibleCount === 1 ? "project" : "projects"}
      </p>

      <div ref={grid} className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <div key={p.slug} hidden={!matches(p)}>
            <ProjectCard project={p} categoryName={labelFor(p.category)} priority={i === 0} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Circular outlined "Explore" button with an arrow. A plain hash link, so
 * Lenis scrolls to the target smoothly (or the browser jumps without JS).
 */
export function ExploreButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="edge group grid size-28 shrink-0 place-items-center rounded-full text-heading [--edge-fill:var(--bg)]"
    >
      <span className="flex flex-col items-center gap-2">
        <span className="label">Explore</span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 text-accent transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M8 2v12M3.5 9.5 8 14l4.5-4.5" />
        </svg>
      </span>
    </a>
  );
}

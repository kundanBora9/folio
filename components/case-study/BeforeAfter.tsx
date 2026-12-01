"use client";

import Image from "next/image";
import { useId, useState } from "react";

/**
 * Before/after comparison. Drag the handle, or use the arrow keys on the
 * underlying range input (it's a real <input type="range"> for accessibility).
 * Without images it renders a placeholder in development and nothing in production.
 */
export function BeforeAfter({
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  before?: string;
  after?: string;
  label: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [split, setSplit] = useState(50);
  const id = useId();
  const ready = Boolean(before && after);
  if (!ready && process.env.NODE_ENV === "production") return null;

  return (
    <figure className="my-10">
      <div className="relative aspect-[16/10] select-none overflow-hidden rounded-[var(--radius-md)] border border-line bg-surface">
        {ready ? (
          <>
            <Image src={after!} alt={`${label}: ${afterLabel}`} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover object-top" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <Image src={before!} alt={`${label}: ${beforeLabel}`} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover object-top" />
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_80%_10%,var(--brand-deep),var(--surface)_70%)]" />
            <div className="absolute inset-0 bg-surface-2" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
            <p className="absolute inset-x-0 bottom-4 text-center text-sm text-muted">
              Before/after placeholder: add before and after images
            </p>
          </>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 text-xs text-heading">{beforeLabel}</span>
        <span className="absolute right-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 text-xs text-heading">{afterLabel}</span>

        {/* Handle */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${split}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-accent" />
          <div className="absolute top-1/2 -left-4 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-accent-fill text-on-accent">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 4 2 8l4 4M10 4l4 4-4 4" />
            </svg>
          </div>
        </div>

        <label htmlFor={id} className="sr-only">
          Compare {beforeLabel.toLowerCase()} and {afterLabel.toLowerCase()}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

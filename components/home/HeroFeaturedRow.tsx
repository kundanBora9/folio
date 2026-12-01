import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/project-types";
import { Stagger } from "@/components/motion/Stagger";
import { ExploreButton } from "@/components/home/ExploreButton";

/**
 * Thin numbered row of the featured case studies along the bottom of the hero
 * (a real sequence, so the 01/02/03 numbering is meaningful), plus the
 * circular Explore button.
 */
export function HeroFeaturedRow({ projects, exploreHref }: { projects: Project[]; exploreHref: string }) {
  return (
    <div className="mt-20 flex flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
      <Stagger as="ol" each={0.08} y={18} className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[repeat(3,minmax(0,1fr))] sm:gap-8" aria-label="Featured case studies">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group flex items-center gap-4">
              <span className="label w-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="edge relative block h-11 w-16 shrink-0 overflow-hidden rounded-[var(--radius-sm)]">
                {p.thumbnail ? (
                  <Image src={p.thumbnail} alt="" fill sizes="64px" className="object-cover object-top" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--brand-deep),var(--violet))] font-display text-lg italic text-on-dark"
                  >
                    {p.name.charAt(0)}
                  </span>
                )}
              </span>
              <span className="min-w-0 flex-1 overflow-hidden">
                <span className="block truncate font-display text-2xl leading-tight text-heading transition-colors duration-300 group-hover:text-accent">
                  {p.name}
                </span>
                <span className="label block truncate text-muted">{p.kind}</span>
              </span>
            </Link>
          </li>
        ))}
      </Stagger>
      <ExploreButton href={exploreHref} label="Explore selected case studies" />
    </div>
  );
}

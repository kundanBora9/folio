import Link from "next/link";
import type { Project } from "@/lib/project-types";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { Attribution } from "@/components/projects/Attribution";

const arrowOut = (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M5 11 11 5M6 5h5v5" />
  </svg>
);

/** Compact project card for the grid: screenshot, name, category, tech, live link. */
export function ProjectCard({
  project,
  categoryName,
  priority = false,
}: {
  project: Project;
  categoryName: string;
  /** Load the screenshot eagerly (first card, which is the LCP image on mobile) */
  priority?: boolean;
}) {
  return (
    <article className="group flex flex-col">
      <ProjectThumb project={project} priority={priority} />
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-xl">{project.name}</h3>
        <span className="label shrink-0 text-muted">{categoryName}</span>
      </div>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-text">{project.description}</p>
      <Attribution project={project} className="mt-4" />
      <p className="mt-3 text-sm text-muted">{project.tech.join(", ")}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem]">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/live inline-flex items-center gap-1.5 font-medium text-heading hover:text-accent"
        >
          Visit live site
          {arrowOut}
          <span className="sr-only">(opens {project.name} in a new tab)</span>
        </a>
        {project.featured && (
          <Link href={`/projects/${project.slug}`} className="link-underline font-medium text-accent">
            Read the case study
          </Link>
        )}
      </div>
    </article>
  );
}

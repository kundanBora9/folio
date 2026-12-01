import Link from "next/link";
import type { Project } from "@/lib/content";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { Attribution } from "@/components/projects/Attribution";
import { ImageMask } from "@/components/motion/ImageMask";
import { Tilt } from "@/components/motion/Tilt";
import { Reveal } from "@/components/motion/Reveal";

/** Large row for a featured case study. Alternates image side on desktop. */
export function FeaturedProject({
  project,
  categoryName,
  flip = false,
}: {
  project: Project;
  categoryName: string;
  flip?: boolean;
}) {
  return (
    <article className="group grid items-center gap-8 md:grid-cols-12 md:gap-12">
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}
      >
        <Tilt>
          <ImageMask>
            <ProjectThumb
              project={project}
              sizes="(min-width: 768px) 58vw, 100vw"
            />
          </ImageMask>
        </Tilt>
      </Link>
      <Reveal delay={0.15} className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <p className="label text-muted">
          {categoryName}
          <span className="text-line"> / </span>
          {project.kind}
        </p>
        <h3 className="mt-3 text-[clamp(2rem,1.4rem+2.2vw,3.5rem)]">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 text-text">{project.description}</p>
        <Attribution project={project} className="mt-6" />
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="What was built">
          {project.surfaces.map((s) => (
            <li key={s} className="label rounded-full border border-line px-3 py-1.5 text-accent-word">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-12 items-center rounded-full bg-accent-fill px-6 font-medium text-on-accent transition-colors duration-300 hover:bg-accent-fill-hover"
          >
            Read the case study
          </Link>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-underline text-heading">
            Visit live site
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </Reveal>
    </article>
  );
}

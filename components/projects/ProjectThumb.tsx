import Image from "next/image";
import type { Project } from "@/lib/project-types";
import { displayDomain } from "@/lib/project-types";

/*
  Project screenshot inside a browser frame. Until a real screenshot is added
  (project.thumbnail), it renders a designed placeholder with the domain and
  name, so layouts can be reviewed without fake images.
*/
export function ProjectThumb({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className = "",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`edge overflow-hidden rounded-[var(--radius-md)] bg-surface ${className}`}>
      <div className="flex items-center gap-2 border-b border-line px-3 py-2" aria-hidden="true">
        <span className="flex gap-1">
          <span className="size-1.5 rounded-full bg-line" />
          <span className="size-1.5 rounded-full bg-line" />
          <span className="size-1.5 rounded-full bg-line" />
        </span>
        <span className="truncate text-[0.7rem] text-muted">{displayDomain(project.url)}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.name} homepage`}
            fill
            sizes={sizes}
            // Next 16: `priority` is deprecated; eager + high fetch priority for the LCP image
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ) : (
          <div
            role="img"
            aria-label={`${project.name}: screenshot coming soon`}
            className="absolute inset-0 flex flex-col justify-end bg-[radial-gradient(70%_70%_at_88%_8%,color-mix(in_oklab,var(--violet)_55%,transparent),transparent_70%),radial-gradient(110%_110%_at_90%_10%,var(--brand-deep),var(--surface)_72%)] p-[6%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          >
            <span className="font-display text-[clamp(1.6rem,1rem+2vw,2.9rem)] leading-none tracking-[-0.01em] text-heading">
              {project.name}
            </span>
            <span className="mt-2 text-xs text-muted">{project.kind}</span>
          </div>
        )}
      </div>
    </div>
  );
}

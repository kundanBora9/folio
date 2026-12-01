import type { Project } from "@/lib/content";
import { Stagger } from "@/components/motion/Stagger";

/** "Clients I've worked with": every live site, as plain linked names. */
export function ClientsStrip({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="clients-title" className="wrap mt-28">
      <div className="border-y border-line py-10">
        <h2 id="clients-title" className="label text-muted">
          Clients I&apos;ve worked with
        </h2>
        <Stagger as="ul" each={0.03} y={16} className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {projects.map((p) => (
            <li key={p.slug}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-[clamp(1.5rem,1.15rem+1.1vw,2.15rem)] tracking-[-0.01em] text-muted transition-colors duration-300 hover:text-heading"
              >
                {p.name}
              </a>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

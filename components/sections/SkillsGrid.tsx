import { Stagger } from "@/components/motion/Stagger";
import { techIcons as icons } from "@/lib/tech-icons";

/** Skills grouped by area (Backend, Database, ...), read from profile.skills. */
export function SkillsGrid({ skills }: { skills: Record<string, string[]> }) {
  return (
    <Stagger each={0.07} className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(skills).map(([group, items]) => (
        <section key={group} aria-label={group} className="bg-bg p-6 transition-colors duration-300 hover:bg-surface md:p-8">
          <h3 className="text-[1.75rem]">{group}</h3>
          <ul className="mt-5 space-y-3">
            {items.map((name) => {
              const icon = icons[name];
              return (
                <li key={name} className="group flex items-center gap-3 text-[0.95rem] text-text">
                  {icon ? (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-[18px] shrink-0 text-muted transition-colors duration-300 group-hover:text-accent"
                      fill="currentColor"
                    >
                      <path d={icon.path} />
                    </svg>
                  ) : (
                    <span aria-hidden="true" className="grid size-[18px] shrink-0 place-items-center">
                      <span className="size-1.5 rounded-full bg-line" />
                    </span>
                  )}
                  {name}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Stagger>
  );
}

import { Stagger } from "@/components/motion/Stagger";
import { techIcons } from "@/lib/tech-icons";

/** "Claude Code (AI-assisted development)" → name "Claude Code", note "AI-assisted development". */
function splitName(skill: string) {
  const m = /^(.*?)\s*\((.+)\)$/.exec(skill);
  return m ? { name: m[1], note: m[2] } : { name: skill, note: undefined };
}

/**
 * Home page tech stack, read from profile.skills:
 * every skill with a logo becomes a tile (in techIcons order), and the rest
 * are listed underneath as "also in the toolkit" chips.
 */
export function TechStack({ skills }: { skills: Record<string, string[]> }) {
  const groupOf = new Map(Object.entries(skills).flatMap(([group, items]) => items.map((s) => [s, group] as const)));
  const tools = Object.keys(techIcons).filter((s) => groupOf.has(s));
  const others = [...groupOf.keys()].filter((s) => !techIcons[s]);

  return (
    <>
      <Stagger
        as="ul"
        each={0.06}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line md:grid-cols-4"
      >
        {tools.map((skill) => {
          const icon = techIcons[skill];
          const { name, note } = splitName(skill);
          return (
            <li
              key={skill}
              className="group flex flex-col justify-between gap-10 bg-bg p-6 transition-colors duration-300 hover:bg-surface md:p-8"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="currentColor"
                className="size-9 text-muted transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:text-accent"
              >
                <path d={icon.path} />
              </svg>
              <div>
                <p className="font-display text-[clamp(1.4rem,1.15rem+0.8vw,1.9rem)] leading-tight tracking-[-0.01em] text-heading">
                  {name}
                </p>
                <p className="label mt-2 text-muted">{note ?? groupOf.get(skill)}</p>
              </div>
            </li>
          );
        })}
      </Stagger>

      {others.length > 0 && (
        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-baseline md:gap-10">
          <h3 className="label shrink-0 text-muted">Also in the toolkit</h3>
          <Stagger as="ul" each={0.025} y={12} className="flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s} className="rounded-full border border-line px-4 py-1.5 text-sm text-text">
                {s}
              </li>
            ))}
          </Stagger>
        </div>
      )}
    </>
  );
}

import type { Service } from "@/lib/content";
import { Stagger } from "@/components/motion/Stagger";

/**
 * Services as rows: title left, details right. Not numbered, since the
 * services aren't a sequence. `detailed` adds the "what's included" list.
 */
export function ServiceList({ services, detailed = false }: { services: Service[]; detailed?: boolean }) {
  return (
    <Stagger as="ul" className="border-t border-line">
      {services.map((s) => (
        <li
          key={s.slug}
          id={s.slug}
          className="grid scroll-mt-28 gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-12 md:py-12"
        >
          <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] md:col-span-5">{s.title}</h3>
          <div className="md:col-span-7">
            <p className="measure text-text">{s.summary}</p>
            {detailed && (
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] text-heading">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </Stagger>
  );
}

import type { ProcessStep } from "@/lib/content";
import { Stagger } from "@/components/motion/Stagger";
import { DrawLine } from "@/components/motion/DrawLine";

/** Compact horizontal track of the 7 steps for the Home teaser. Numbered: it is a sequence. */
export function ProcessTrack({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="relative">
      {/* Connecting line draws across the steps as you scroll */}
      <DrawLine axis="x" className="inset-x-0 -top-px z-10 h-0.5" />
      <Stagger
        as="ol"
        each={0.06}
        className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-4 lg:grid-cols-7"
      >
        {steps.map((step, i) => (
          <li key={step.title} className="group bg-bg p-5 transition-colors duration-300 last:col-span-2 hover:bg-surface lg:last:col-span-1">
            <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-6 font-display text-2xl leading-none tracking-[-0.01em] text-heading transition-transform duration-300 group-hover:translate-x-1">
              {step.title}
            </p>
          </li>
        ))}
      </Stagger>
    </div>
  );
}

/** Full process for the Process page: a vertical timeline with what you get at each step. */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative">
      {/* Progress line down the left edge, drawn by scroll */}
      <DrawLine axis="y" className="-left-px top-0 bottom-0 hidden w-0.5 md:block" />
      {steps.map((step, i) => (
        <li key={step.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-12 md:py-14 md:pl-8">
          <div className="flex items-baseline gap-5 md:col-span-5">
            <span className="font-display text-[clamp(2.5rem,1.8rem+2.4vw,4.5rem)] leading-none tracking-[-0.01em] text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)]">{step.title}</h2>
          </div>
          <div className="md:col-span-7">
            <p className="measure text-text">{step.summary}</p>
            <p className="mt-4 text-[0.95rem] text-heading">
              <span className="label mr-2 text-muted">You get</span>
              {step.outcome}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

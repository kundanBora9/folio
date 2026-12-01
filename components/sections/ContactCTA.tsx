import { mailHref, profile, whatsappHref } from "@/lib/profile";
import { ButtonLink } from "@/components/ui/Button";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Magnetic } from "@/components/motion/Magnetic";

/** Closing call to action used at the bottom of most pages. */
export function ContactCTA({
  title = "Have a booking, visa or travel platform in mind?",
  accent = "platform",
}: {
  title?: string;
  accent?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="wrap mt-32">
      <div className="edge relative overflow-hidden rounded-[var(--radius-lg)] bg-surface px-6 py-16 sm:px-12 md:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand-deep opacity-15 blur-3xl dark:opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 top-10 size-[14rem] rounded-full bg-violet opacity-10 blur-3xl dark:opacity-40"
        />
        <div className="relative">
          <AccentHeading id="cta-title" text={title} accent={accent} className="max-w-[16ch] text-[clamp(2.75rem,1.5rem+4.6vw,5.75rem)]" />
          <p className="measure mt-6 text-text">
            Tell me what your customers, agents and team need to do. I&apos;ll reply with questions and
            a suggested next step.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic strength={0.4}>
              <ButtonLink href="/contact">Tell me your idea</ButtonLink>
            </Magnetic>
            <ButtonLink href={whatsappHref()} variant="ghost">
              WhatsApp
            </ButtonLink>
            <ButtonLink href={mailHref()} variant="ghost">
              {profile.email}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

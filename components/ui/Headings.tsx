import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { AccentHeading } from "@/components/ui/AccentHeading";

/** Top of an inner page: a large serif title (one accent word) and an optional lede. */
export function PageIntro({ title, accent, children }: { title: string; accent?: string; children?: ReactNode }) {
  return (
    <header className="wrap pb-16 pt-[clamp(3rem,10vh,7rem)] md:pb-24">
      <AccentHeading
        as="h1"
        intro
        text={title}
        accent={accent}
        className="max-w-[15ch] font-display text-[clamp(3.25rem,1.6rem+6.6vw,7.75rem)] leading-[0.95] tracking-[-0.01em]"
      />
      {children && (
        <Reveal intro delay={0.35} className="lede measure mt-8">
          {children}
        </Reveal>
      )}
    </header>
  );
}

/** Section heading (one accent word) with optional intro and a link to the full page. */
export function SectionHeader({
  id,
  title,
  accent,
  intro,
  link,
}: {
  id: string;
  title: string;
  accent?: string;
  intro?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
      <div>
        <AccentHeading id={id} text={title} accent={accent} className="max-w-[18ch] text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]" />
        {intro && (
          <Reveal as="p" delay={0.15} className="measure mt-5 text-text">
            {intro}
          </Reveal>
        )}
      </div>
      {link && (
        <Link href={link.href} className="link-underline ui-type shrink-0 text-heading">
          {link.label}
        </Link>
      )}
    </div>
  );
}

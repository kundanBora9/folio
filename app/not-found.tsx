import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { NotFoundArt } from "@/components/motion/NotFoundArt";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap pb-16 pt-[clamp(3rem,12vh,9rem)]">
      <p className="label text-accent-word">Error 404</p>
      <NotFoundArt />
      <p className="lede measure mt-8">
        This page doesn&apos;t exist or has moved. The projects and contact details are still where they
        should be.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/projects">See projects</ButtonLink>
        <ButtonLink href="/" variant="ghost">
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
  );
}

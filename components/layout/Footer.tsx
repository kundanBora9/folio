import Link from "next/link";
import { mailHref, profile, socialLinks, whatsappHref } from "@/lib/profile";
import { navLinks } from "@/lib/site";
import { StatusDot } from "@/components/ui/StatusDot";
import { BackToTop } from "@/components/layout/BackToTop";
import { cvAvailable } from "@/lib/assets";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="wrap grid gap-16 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <p className="label flex items-center gap-3 text-text">
            <StatusDot />
            {profile.availability}
          </p>
          <a
            href={mailHref()}
            className="link-underline mt-6 inline-block font-display text-[clamp(1.6rem,1rem+2.4vw,2.75rem)] leading-tight tracking-[-0.01em] text-heading"
          >
            {profile.email}
          </a>
          <p className="mt-4 text-text">
            Based in {profile.location}.{" "}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-underline text-heading">
              Message on WhatsApp
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="label text-muted">Pages</h2>
          <ul className="mt-4 space-y-2">
            {[...navLinks, { href: "/contact", label: "Contact" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-underline text-heading">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="label text-muted">Elsewhere</h2>
          <ul className="mt-4 space-y-2">
            {socialLinks().map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-underline text-heading">
                  {link.label}
                </a>
              </li>
            ))}
            {cvAvailable() && (
              <li>
                <a href={profile.cv_path} download className="link-underline text-heading">
                  Download CV
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="wrap">
        <div className="label flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-muted">
          <p>
            {profile.name}, {profile.role}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

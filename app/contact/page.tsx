import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { mailHref, phoneHref, profile, socialLinks, whatsappHref } from "@/lib/profile";
import { PageIntro } from "@/components/ui/Headings";
import { StatusDot } from "@/components/ui/StatusDot";
import { ContactForms } from "@/components/contact/ContactForms";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Tell ${profile.first_name} about your website, dashboard or booking platform.`,
  path: "/contact",
});

export default function ContactPage() {
  const direct = [
    { label: "Email", value: profile.email, href: mailHref() },
    { label: "Phone", value: profile.phone, href: phoneHref() },
    { label: "WhatsApp", value: "Message me", href: whatsappHref(), external: true },
  ];

  return (
    <>
      <PageIntro title="Let's build it." accent="build">
        <p>
          Share your idea with the form, or reach me directly. The more you tell me about your customers
          and your team, the better my first reply will be.
        </p>
      </PageIntro>

      <div className="wrap grid gap-16 lg:grid-cols-12">
        <section aria-label="Contact forms" className="lg:col-span-7">
          <ContactForms />
        </section>

        <aside aria-label="Direct contact" className="lg:col-span-4 lg:col-start-9">
          <p className="label flex items-center gap-3 text-text">
            <StatusDot />
            {profile.availability}
          </p>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {direct.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 py-5">
                <dt className="label text-muted">{d.label}</dt>
                <dd>
                  <a
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link-underline text-heading"
                  >
                    {d.value}
                  </a>
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-5">
              <dt className="label text-muted">Based in</dt>
              <dd className="text-heading">{profile.location}</dd>
            </div>
          </dl>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks().map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-heading">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}

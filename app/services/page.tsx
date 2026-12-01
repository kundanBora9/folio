import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/content";
import { PageIntro } from "@/components/ui/Headings";
import { ServiceList } from "@/components/sections/ServiceList";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Custom websites, web apps and dashboards, admin and staff systems, and ongoing maintenance for travel, hospitality and visa businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Websites, dashboards and the systems behind them." accent="systems">
        <p>
          Every project is quoted after a discovery call, because a resort website and a visa platform
          with agent logins are very different builds.
        </p>
      </PageIntro>

      <section aria-labelledby="services-list-title" className="wrap">
        <h2 id="services-list-title" className="sr-only">
          Services
        </h2>
        <ServiceList services={services} detailed />
      </section>

      <ContactCTA title="Not sure which of these you need?" accent="need" />
    </>
  );
}

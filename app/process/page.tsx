import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { processSteps } from "@/lib/content";
import { PageIntro } from "@/components/ui/Headings";
import { ProcessTimeline } from "@/components/sections/ProcessList";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = pageMetadata({
  title: "Process",
  description: "How a project runs, from discovery and planning to launch and ongoing support.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageIntro title="How a project runs." accent="runs">
        <p>
          The same seven steps on every project. You see progress at each one and nothing goes live
          without your approval.
        </p>
      </PageIntro>

      <section aria-label="Process steps" className="wrap">
        <ProcessTimeline steps={processSteps} />
      </section>

      <ContactCTA title="Ready to start with discovery?" accent="discovery" />
    </>
  );
}

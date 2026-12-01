import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { categories, getFeaturedProjects, getProjects } from "@/lib/content";
import { currentJob } from "@/lib/profile";
import { PageIntro } from "@/components/ui/Headings";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Live websites and platforms for travel, visa, hospitality, wedding and business brands.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects();
  const featuredCount = getFeaturedProjects().length;
  const job = currentJob();

  return (
    <>
      <PageIntro title="Work" accent="Work">
        <p>
          Live websites for travel, visa, hospitality, wedding and business brands
          {job ? `, built at ${job.company}` : ""}.{" "}
          {featuredCount} of them have full case studies.
        </p>
      </PageIntro>

      <section aria-labelledby="projects-list-title" className="wrap">
        <h2 id="projects-list-title" className="sr-only">
          All projects
        </h2>
        <ProjectsGrid projects={projects} categories={categories} />
      </section>

      <ContactCTA />
    </>
  );
}

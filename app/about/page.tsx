import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { currentJob, formatMonth, profile } from "@/lib/profile";
import { PageIntro } from "@/components/ui/Headings";
import { ButtonLink } from "@/components/ui/Button";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { cvAvailable } from "@/lib/assets";
import { Reveal } from "@/components/motion/Reveal";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Stagger } from "@/components/motion/Stagger";
import { DrawLine } from "@/components/motion/DrawLine";
import { Counter } from "@/components/motion/Counter";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `${profile.name}, ${profile.role} in ${profile.location}. Core PHP and MySQL platforms for travel, visa and hospitality businesses.`,
  path: "/about",
});

const approach = [
  {
    title: "Plan the data before the screens",
    body: "Applications, payments, documents and users are mapped first, so every dashboard and report has something solid underneath it.",
  },
  {
    title: "Build for the people who run it",
    body: "Owners and agents use the platform every day. Each role gets a dashboard that shows what they need and nothing they shouldn't touch.",
  },
  {
    title: "Hand over something you can manage",
    body: "Content, settings and users are editable from the admin, so routine changes don't need a developer.",
  },
];

const sectors = ["Travel and tours", "Visa services", "Resorts and hospitality", "Weddings and events", "Business and brand"];

const sectionTitle = "text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]";

export default function AboutPage() {
  const job = currentJob();

  return (
    <>
      <PageIntro title="I build the whole platform, not just the homepage." accent="whole">
        <p>
          I&apos;m {profile.first_name}, a {profile.role.toLowerCase()} based in {profile.location}.
        </p>
      </PageIntro>

      <section aria-labelledby="story-title" className="wrap grid gap-12 md:grid-cols-12">
        <h2 id="story-title" className="sr-only">
          My story
        </h2>
        {/* Part of the intro (moves only) so the first paragraph is painted for LCP on mobile */}
        <Stagger intro delay={0.4} each={0.1} className="space-y-6 text-text md:col-span-7">
          {job && (
            <p className="measure">
              Since {formatMonth(job.start)} I&apos;ve been a {job.title.toLowerCase()} at {job.company}, where I
              have contributed to {profile.projects_delivered} live projects. They include B2C and B2B travel
              and visa platforms with visa data for 120+ countries, built with Core PHP and MySQL.
            </p>
          )}
          <p className="measure">
            My strengths are on the backend and in the parts clients use every day: business logic, REST
            API integration, admin dashboards, dynamic forms, authentication with sessions and cookies,
            document uploads, OCR integration and responsive frontends.
          </p>
          <p className="measure">
            Most of these clients don&apos;t need a brochure site. They need a system: a public site where
            customers find what they need and apply, dashboards where users and agents track their files,
            and an admin backend where the owner runs the business.
          </p>
          <p className="measure">
            [FILL IN] A few sentences about how you got into web development and what you enjoy about it.
          </p>
          {cvAvailable() && (
            <div className="pt-4">
              <ButtonLink href={profile.cv_path} download>
                Download CV (PDF)
              </ButtonLink>
            </div>
          )}
        </Stagger>

        <Reveal
          as="dl"
          delay={0.2} className="grid h-fit grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 md:col-span-4 md:col-start-9"
        >
          <div>
            <dt className="label text-muted">Years of experience</dt>
            <dd className="mt-1 font-display text-5xl leading-none tracking-[-0.01em] text-heading">
              <Counter value={String(profile.experience_years)} />
            </dd>
          </div>
          <div>
            <dt className="label text-muted">Live projects</dt>
            <dd className="mt-1 font-display text-5xl leading-none tracking-[-0.01em] text-heading">
              <Counter value={profile.projects_delivered} />
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="label text-muted">Industries</dt>
            <dd className="mt-2 text-heading">{sectors.join(", ")}</dd>
          </div>
        </Reveal>
      </section>

      {/* Experience timeline: reads profile.employment, so more roles can be added later */}
      <section aria-labelledby="experience-title" className="wrap mt-32">
        <AccentHeading id="experience-title" text="Experience" accent="Experience" className={sectionTitle} />
        <ol className="relative mt-12 border-l border-line">
          {/* The timeline line grows as you scroll through it */}
          <DrawLine axis="y" className="-left-px top-0 bottom-0 w-px" />
          {profile.employment.map((role) => (
            <li key={`${role.company}-${role.start}`} className="relative pb-4 pl-8 md:pl-12">
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${role.current ? "bg-accent" : "bg-line"}`}
              />
              <p className="label text-muted">
                {formatMonth(role.start)} to {formatMonth(role.end)}
              </p>
              <h3 className="mt-2 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">
                {role.title}
                <span className="text-muted"> at </span>
                {role.company_url ? (
                  <a href={role.company_url} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {role.company}
                  </a>
                ) : (
                  role.company
                )}
              </h3>
              <p className="measure mt-3 text-text">{role.summary}</p>
              <Stagger as="ul" each={0.06} y={20} className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                {role.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.95rem] text-heading">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brand-deep ring-1 ring-line" />
                    {h}
                  </li>
                ))}
              </Stagger>
            </li>
          ))}
        </ol>

        <Reveal as="h3" className="mt-20 text-[2rem]">
          Education
        </Reveal>
        <Reveal as="ul" delay={0.1} className="mt-6 divide-y divide-line border-y border-line">
          {profile.education.map((ed) => (
            <li key={ed.title} className="grid gap-1 py-5 md:grid-cols-12 md:gap-8">
              <span className="text-heading md:col-span-6">{ed.title}</span>
              <span className="text-text md:col-span-4">{ed.school}</span>
              <span className="text-sm text-muted md:col-span-2 md:text-right">
                {formatMonth(ed.start)} to {formatMonth(ed.end)}
              </span>
            </li>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="approach-title" className="wrap mt-32">
        <AccentHeading id="approach-title" text="How I work" accent="work" className={sectionTitle} />
        <Stagger as="ul" className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-12">
          {approach.map((a) => (
            <li key={a.title}>
              <h3 className="text-[1.75rem]">{a.title}</h3>
              <p className="mt-3 text-text">{a.body}</p>
            </li>
          ))}
        </Stagger>
      </section>

      <section aria-labelledby="skills-title" className="wrap mt-32">
        <AccentHeading id="skills-title" text="Skills" accent="Skills" className={sectionTitle} />
        <div className="mt-12">
          <SkillsGrid skills={profile.skills} />
        </div>
      </section>

      <section aria-labelledby="ai-title" className="wrap mt-32">
        <Reveal className="edge grid gap-10 rounded-[var(--radius-lg)] bg-surface p-8 md:grid-cols-12 md:p-14">
          <AccentHeading
            id="ai-title"
            split={false}
            text="How I use AI in my work"
            accent="AI"
            className="text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)] md:col-span-5"
          />
          <div className="space-y-5 text-text md:col-span-7">
            <p>
              I use <span className="text-heading">Claude Code</span> for AI-assisted development: writing
              code, refactoring and debugging.
            </p>
            <p>
              I decide the design and the architecture. AI speeds up the execution, and I review
              everything before it ships. For clients, that means more time spent on the parts that need
              judgement and faster delivery of the rest.
            </p>
          </div>
        </Reveal>
      </section>

      <ContactCTA />
    </>
  );
}

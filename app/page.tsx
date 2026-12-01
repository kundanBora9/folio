import { currentJob, profile } from "@/lib/profile";
import {
  categories,
  categoryLabel,
  getFeaturedProjects,
  getProjects,
  getTestimonials,
  processSteps,
  services,
} from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { StatusDot } from "@/components/ui/StatusDot";
import { SectionHeader } from "@/components/ui/Headings";
import { PlatformFrame } from "@/components/sections/PlatformFrame";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ClientsStrip } from "@/components/projects/ClientsStrip";
import { ServiceList } from "@/components/sections/ServiceList";
import { TechStack } from "@/components/sections/TechStack";
import { ProcessTrack } from "@/components/sections/ProcessList";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { HorizontalGallery } from "@/components/projects/HorizontalGallery";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Stagger } from "@/components/motion/Stagger";
import { Magnetic } from "@/components/motion/Magnetic";
import { Counter } from "@/components/motion/Counter";
import { Parallax } from "@/components/motion/Parallax";
import { HeroArt } from "@/components/home/HeroArt";
import { HeroFeaturedRow } from "@/components/home/HeroFeaturedRow";

export default function Home() {
  const projects = getProjects();
  const featured = getFeaturedProjects();
  const job = currentJob();
  const more = projects.filter((p) => !p.featured);
  const categoryNames = Object.fromEntries(categories.map((c) => [c.id, c.label]));

  return (
    <>
      {/* Hero: name as type, then the pitch beside the "three doors" frame.
          Everything here plays as one intro when the preloader or page transition leaves. */}
      <section aria-labelledby="hero-title" className="wrap relative isolate overflow-x-clip pt-[clamp(2.5rem,8vh,6rem)]">
        <Parallax speed={10} className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[52rem] w-[80rem] max-w-[100vw] -translate-x-1/2">
          <HeroArt />
        </Parallax>
        {/* Eyebrow: small uppercase label above the headline */}
        <Reveal intro y={12} className="label flex items-center gap-3 text-text">
          <StatusDot />
          {profile.availability}, {profile.location}
        </Reveal>
        <AccentHeading as="h1" id="hero-title" split="chars" intro text={profile.name} className="display mt-6" />

        <div className="mt-12 grid items-start gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-4">
            <SplitHeading as="p" intro delay={0.35} className="lede">
              <span className="text-heading">{profile.role}.</span> {profile.tagline}
            </SplitHeading>
            <Reveal as="p" intro delay={0.55} className="mt-5 text-text">
              {job ? `At ${job.company} I build` : "I build"} Core PHP and MySQL platforms for travel, visa
              and hospitality clients: the public site, customer and agent dashboards, and the admin
              backend behind them.
            </Reveal>
            <Stagger intro delay={0.7} className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <ButtonLink href="/projects">View work</ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="/contact" variant="ghost">
                  Hire me
                </ButtonLink>
              </Magnetic>
            </Stagger>
            <Reveal as="dl" intro delay={0.85} className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="sr-only">Live projects</dt>
                <dd className="font-display text-6xl leading-none tracking-[-0.01em] text-heading">
                  <Counter value={profile.projects_delivered} intro />
                </dd>
                <dd className="mt-1 text-sm text-muted">live projects</dd>
              </div>
              <div>
                <dt className="sr-only">Years of experience</dt>
                <dd className="font-display text-6xl leading-none tracking-[-0.01em] text-heading">
                  <Counter value={String(profile.experience_years)} intro />
                </dd>
                <dd className="mt-1 text-sm text-muted">years of experience</dd>
              </div>
            </Reveal>
          </div>
          <Reveal intro delay={0.45} y={48} className="lg:col-span-7">
            <PlatformFrame />
          </Reveal>
        </div>

        <HeroFeaturedRow projects={featured} exploreHref="#work-title" />
      </section>

      <ClientsStrip projects={projects} />

      <section aria-labelledby="work-title" className="wrap mt-32">
        <SectionHeader
          id="work-title"
          title="Selected case studies"
          accent="case"
          intro={`How each platform was planned, built and launched${job ? ` at ${job.company}` : ""}, from the client's brief to the admin panel.`}
          link={{ href: "/projects", label: "All projects" }}
        />
        <div className="mt-16 space-y-24 md:space-y-32">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} categoryName={categoryLabel(p.category)} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <HorizontalGallery projects={more} categoryNames={categoryNames} />

      <section aria-labelledby="services-title" className="wrap mt-40">
        <SectionHeader
          id="services-title"
          title="What I build"
          accent="build"
          link={{ href: "/services", label: "Services in detail" }}
        />
        <div className="mt-12">
          <ServiceList services={services} />
        </div>
      </section>

      <section aria-labelledby="stack-title" className="wrap mt-32">
        <SectionHeader
          id="stack-title"
          title="The stack behind every build"
          accent="stack"
          intro="The languages and tools I use to build each site, dashboard and admin panel, from the database up."
        />
        <div className="mt-12">
          <TechStack skills={profile.skills} />
        </div>
      </section>

      <section aria-labelledby="process-title" className="wrap mt-32">
        <SectionHeader
          id="process-title"
          title="From first call to ongoing support"
          accent="ongoing"
          intro="Seven steps, the same on every project, so you always know what happens next."
          link={{ href: "/process", label: "How each step works" }}
        />
        <div className="mt-12">
          <ProcessTrack steps={processSteps} />
        </div>
      </section>

      <Testimonials items={getTestimonials()} />

      <ContactCTA />
    </>
  );
}

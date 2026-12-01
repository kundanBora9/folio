import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { categoryLabel, getFeaturedProjects, getProject } from "@/lib/content";
import { getCaseStudy, showValue, type Figure } from "@/lib/case-studies";
import { ProjectThumb } from "@/components/projects/ProjectThumb";
import { ButtonLink } from "@/components/ui/Button";
import { CaseNav } from "@/components/case-study/CaseNav";
import { ReadingProgress } from "@/components/case-study/ReadingProgress";
import { mdxComponents } from "@/components/case-study/mdx-components";
import { displayDomain } from "@/lib/project-types";
import { caseStudyJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Stagger } from "@/components/motion/Stagger";
import { ImageMask } from "@/components/motion/ImageMask";
import { Counter } from "@/components/motion/Counter";
import { Magnetic } from "@/components/motion/Magnetic";

// Only featured projects with an MDX file get a page. Other slugs call notFound()
// (Cache Components doesn't allow `dynamicParams = false`).
export function generateStaticParams() {
  return getFeaturedProjects().map((p) => ({ slug: p.slug }));
}

async function load(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);
  if (!project || !project.featured || !study) notFound();
  return { project, study };
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { project, study } = await load(params);
  return pageMetadata({
    title: `${project.name} case study`,
    description: study.meta.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

function Figures({ title, items, source }: { title: string; items: Figure[]; source?: string }) {
  return (
    <Reveal as="section" aria-label={title} className="edge rounded-[var(--radius-lg)] bg-surface p-6 md:p-8">
      <h2 className="text-lg">{title}</h2>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
        {items.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dt className="label mt-3 text-text">{f.label}</dt>
            <dd className="font-display text-[clamp(2rem,1.6rem+1.4vw,3rem)] leading-none tracking-[-0.01em] text-accent">
              <Counter value={f.value} />
            </dd>
          </div>
        ))}
      </dl>
      {source && <p className="mt-6 text-sm text-muted">{source}</p>}
    </Reveal>
  );
}

/*
  The route shell must not depend on URL data (Cache Components / instant navigation),
  so `params` is awaited inside <Suspense>. Listed slugs are still fully prerendered.
*/
export default function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <ReadingProgress />
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
    </>
  );
}

function CaseStudySkeleton() {
  return (
    <div className="wrap pt-[clamp(2.5rem,8vh,5rem)]" aria-busy="true" aria-label="Loading case study">
      <div className="h-4 w-24 rounded-full bg-surface" />
      <div className="mt-12 h-[clamp(3rem,1.4rem+7.2vw,9rem)] w-3/4 rounded-[var(--radius-md)] bg-surface" />
      <div className="mt-8 h-24 max-w-[38rem] rounded-[var(--radius-md)] bg-surface" />
      <div className="mt-16 aspect-[16/10] rounded-[var(--radius-md)] bg-surface" />
    </div>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { project, study } = await load(params);
  const { meta } = study;

  const compiled = await Promise.all(
    study.sections.map(async (s) => {
      const { content } = await compileMDX({ source: s.body, components: mdxComponents });
      return { ...s, content };
    }),
  );

  // Next case study cycles through the featured list.
  const featured = getFeaturedProjects();
  const next = featured[(featured.findIndex((p) => p.slug === project.slug) + 1) % featured.length];

  const overview = [
    { label: "Client", value: meta.client },
    { label: "Industry", value: meta.industry },
    { label: "My role", value: project.my_role },
    { label: "Built at", value: project.built_at },
    { label: "Timeline", value: meta.timeline },
    { label: "Category", value: categoryLabel(project.category) },
  ].filter((row) => showValue(row.value));

  const navSections = [{ id: "overview", title: "Overview" }, ...compiled.map(({ id, title }) => ({ id, title }))];

  return (
    <>
      <JsonLd data={caseStudyJsonLd(project, meta.summary, meta.client)} />
      <header className="wrap pt-[clamp(2.5rem,8vh,5rem)]">
        <Link href="/projects" className="link-underline label text-muted hover:text-heading">
          All work
        </Link>
        <Reveal intro y={12} as="p" className="label mt-10 text-accent-word">
          Case study<span className="text-line"> / </span>
          {project.kind}
        </Reveal>
        {/* Accent defaults to the last word of the project name */}
        <AccentHeading as="h1" split="chars" intro text={project.name} className="display mt-4" />
        <SplitHeading as="p" intro delay={0.3} className="lede measure mt-8">
          {meta.summary}
        </SplitHeading>
        <Stagger intro delay={0.5} className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <ButtonLink href={project.url}>Visit {displayDomain(project.url)}</ButtonLink>
          </Magnetic>
          <ButtonLink href="#overview" variant="ghost">
            Read the case study
          </ButtonLink>
        </Stagger>
        <ImageMask intro className="mt-16">
          <ProjectThumb project={project} priority sizes="(min-width: 1312px) 1216px, 100vw" />
        </ImageMask>
      </header>

      <div className="wrap mt-20 grid gap-12 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <CaseNav sections={navSections} />
        </aside>

        <article className="min-w-0 lg:col-span-8 lg:col-start-5">
          <section id="overview" aria-labelledby="overview-title" className="scroll-mt-28">
            <h2 id="overview-title" className="flex items-baseline gap-4 text-[clamp(1.9rem,1.4rem+1.6vw,3rem)]">
              <span className="text-base font-normal tabular-nums text-accent">01</span>
              Overview
            </h2>
            <Stagger as="dl" each={0.06} y={18} className="mt-8 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
              {overview.map((row) => (
                <div key={row.label}>
                  <dt className="label text-muted">{row.label}</dt>
                  <dd className="mt-1 text-heading">{row.value}</dd>
                </div>
              ))}
              <div>
                <dt className="label text-muted">Live site</dt>
                <dd className="mt-1">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-underline text-accent">
                    {displayDomain(project.url)}
                  </a>
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="label text-muted">Tech</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-heading">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </Stagger>
            {meta.credit_note && <p className="mt-8 text-text">{meta.credit_note}</p>}

            {Boolean(meta.platform_figures?.length || meta.client_figures?.length) && (
              <div className="mt-12 space-y-6">
                {meta.platform_figures?.length ? (
                  <Figures title="Platform figures" items={meta.platform_figures} source={meta.platform_figures_source} />
                ) : null}
                {meta.client_figures?.length ? (
                  <Figures title="Client's figures" items={meta.client_figures} source={meta.client_figures_source} />
                ) : null}
              </div>
            )}
          </section>

          {compiled.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-24 scroll-mt-28 border-t border-line pt-12">
              <Reveal y={20}>
                <h2 id={`${s.id}-title`} className="flex items-baseline gap-4 text-[clamp(1.9rem,1.4rem+1.6vw,3rem)]">
                  <span className="text-base font-normal tabular-nums text-accent">{String(i + 2).padStart(2, "0")}</span>
                  {s.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>{s.content}</Reveal>
            </section>
          ))}
        </article>
      </div>

      {next && next.slug !== project.slug && (
        <section aria-label="Next case study" className="wrap mt-32">
          <Link
            href={`/projects/${next.slug}`}
            className="edge group relative block overflow-hidden rounded-[var(--radius-lg)] bg-surface p-8 md:p-14"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(160deg,var(--brand-deep),var(--violet))] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-y-100"
            />
            <span className="label relative text-muted transition-colors duration-500 group-hover:text-on-dark-muted">Next case study</span>
            <span className="relative mt-4 flex items-end justify-between gap-6">
              <span className="font-display text-[clamp(2.5rem,1.5rem+4.5vw,6.5rem)] leading-[0.95] tracking-[-0.01em] text-heading transition-[color,transform] duration-700 ease-[var(--ease-out)] group-hover:translate-x-3 group-hover:text-on-dark">
                {next.name}
              </span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="mb-3 size-10 shrink-0 text-heading transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2 group-hover:text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="relative mt-4 block text-text transition-colors duration-500 group-hover:text-on-dark-muted">{next.kind}</span>
          </Link>
        </section>
      )}
    </>
  );
}

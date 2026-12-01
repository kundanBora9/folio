import type { Metadata } from "next";
import { currentJob, profile, socialLinks } from "@/lib/profile";
import { siteUrl } from "@/lib/site";
import type { Project } from "@/lib/project-types";

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter
 * fields. Relative paths resolve against metadataBase (set in the root layout).
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} | ${profile.name}` : profile.site.title;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: fullTitle, description, siteName: profile.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

const personId = () => `${siteUrl()}/#person`;

export function personJsonLd() {
  const job = currentJob();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    jobTitle: profile.role,
    description: profile.site.description,
    url: siteUrl(),
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    ...(job ? { worksFor: { "@type": "Organization", name: job.company, ...(job.company_url ? { url: job.company_url } : {}) } } : {}),
    alumniOf: profile.education.map((ed) => ({ "@type": "EducationalOrganization", name: ed.school })),
    knowsAbout: Object.values(profile.skills).flat(),
    sameAs: socialLinks().map((link) => link.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    name: profile.site.title,
    description: profile.site.description,
    url: siteUrl(),
    inLanguage: "en",
    author: { "@id": personId() },
  };
}

export function caseStudyJsonLd(project: Project, summary: string, client: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} case study`,
    headline: `${project.name}: ${project.kind}`,
    description: summary,
    url: `${siteUrl()}/projects/${project.slug}`,
    image: `${siteUrl()}/projects/${project.slug}/opengraph-image`,
    inLanguage: "en",
    creator: { "@id": personId() },
    ...(project.built_at ? { producer: { "@type": "Organization", name: project.built_at } } : {}),
    about: { "@type": "WebSite", name: client, url: project.url },
    keywords: project.tech.join(", "),
  };
}

import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getFeaturedProjects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

// lastModified comes from the content files' modification times, so it changes
// only when the content does (no build-time `new Date()`). The sitemap is
// generated at build time, so the dynamic path is excluded from file tracing.
const modified = (...parts: string[]) => {
  try {
    return fs.statSync(path.join(/* turbopackIgnore: true */ process.cwd(), ...parts)).mtime;
  } catch {
    return undefined;
  }
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const profileDate = modified("content", "profile.json");
  const pages: { path: string; priority: number; date?: Date }[] = [
    { path: "", priority: 1, date: profileDate },
    { path: "/projects", priority: 0.9, date: modified("content", "projects") },
    { path: "/about", priority: 0.8, date: profileDate },
    { path: "/services", priority: 0.7, date: modified("content", "services.json") },
    { path: "/process", priority: 0.6, date: modified("content", "process.json") },
    { path: "/contact", priority: 0.7, date: profileDate },
  ];

  return [
    ...pages.map((p) => ({ url: `${base}${p.path}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: p.priority })),
    ...getFeaturedProjects().map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: modified("content", "case-studies", `${p.slug}.mdx`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

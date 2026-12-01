import "server-only";
import fs from "node:fs";
import path from "node:path";
import categoriesData from "@/content/categories.json";
import servicesData from "@/content/services.json";
import processData from "@/content/process.json";
import testimonialsData from "@/content/testimonials.json";

export type { CategoryId, Project, Service, ProcessStep, Testimonial } from "@/lib/project-types";
export { displayDomain } from "@/lib/project-types";
import type { CategoryId, Project, Service, ProcessStep, Testimonial } from "@/lib/project-types";

export const categories = categoriesData.categories as { id: CategoryId; label: string }[];

export const categoryLabel = (id: CategoryId) =>
  categories.find((c) => c.id === id)?.label ?? id;

const projectsDir = path.join(process.cwd(), "content", "projects");

/** All projects from /content/projects/*.json, sorted by their `order` field. */
export function getProjects(): Project[] {
  return fs
    .readdirSync(projectsDir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(fs.readFileSync(path.join(projectsDir, file), "utf8")) as Project)
    .sort((a, b) => a.order - b.order);
}

export const getFeaturedProjects = () => getProjects().filter((p) => p.featured);

export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export const services = servicesData as Service[];
export const processSteps = processData as ProcessStep[];

/**
 * Placeholder testimonials (placeholder: true) show in development so the
 * layout can be reviewed, and are dropped from production builds. Never invent quotes.
 */
export function getTestimonials(): Testimonial[] {
  const all = testimonialsData as Testimonial[];
  return process.env.NODE_ENV === "production" ? all.filter((t) => !t.placeholder) : all;
}

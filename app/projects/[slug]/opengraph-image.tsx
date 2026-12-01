import { notFound } from "next/navigation";
import { getFeaturedProjects, getProject } from "@/lib/content";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getFeaturedProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.featured) notFound();
  return renderOg({ eyebrow: `Case study / ${project.kind}`, title: project.name, subtitle: project.description });
}

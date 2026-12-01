import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CASE_STUDY_SECTIONS, PLACEHOLDER } from "@/lib/case-study-sections";

export type Figure = { value: string; label: string };

export type CaseStudyMeta = {
  slug: string;
  client: string;
  industry: string;
  timeline: string;
  summary: string;
  /** Plain-language attribution shown in the overview, e.g. the agency footer credit */
  credit_note?: string;
  /** Usage numbers of the platform (from its dashboard or the resume). Never "my results". */
  platform_figures?: Figure[];
  platform_figures_source?: string;
  /** The client's own business numbers, as shown on their website */
  client_figures?: Figure[];
  client_figures_source?: string;
};

export type CaseStudySection = {
  id: string;
  title: string;
  /** Raw MDX for this section, without its heading */
  body: string;
  /** True when the section only contains [FILL IN] placeholders */
  placeholderOnly: boolean;
};

export type CaseStudy = { meta: CaseStudyMeta; sections: CaseStudySection[] };

const dir = path.join(process.cwd(), "content", "case-studies");
const isProduction = process.env.NODE_ENV === "production";

export const caseStudyExists = (slug: string) => fs.existsSync(path.join(dir, `${slug}.mdx`));

/**
 * Drop paragraphs and list items that still contain [FILL IN], so the live site
 * never shows placeholders. Blocks are separated by blank lines.
 */
function stripPlaceholders(body: string) {
  return body
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n");
      const isList = lines.every((l) => /^\s*([-*]|\d+\.)\s/.test(l) || l.trim() === "");
      if (isList) return lines.filter((l) => !l.includes(PLACEHOLDER)).join("\n");
      return block.includes(PLACEHOLDER) ? "" : block;
    })
    .filter((block) => block.trim() !== "")
    .join("\n\n");
}

/** True when nothing but headings is left (e.g. a "###" with all its content stripped). */
const hasContent = (body: string) => body.split("\n").some((l) => l.trim() !== "" && !l.startsWith("#"));

export function getCaseStudy(slug: string): CaseStudy | null {
  const file = path.join(dir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;

  // Normalise Windows line endings so blank-line block splitting works everywhere.
  const { data, content } = matter(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n"));
  const meta = data as CaseStudyMeta;

  // Split the body on "## " headings and match each to the template.
  const chunks = content.split(/^## +/m).slice(1);
  const sections: CaseStudySection[] = [];
  for (const chunk of chunks) {
    const newline = chunk.indexOf("\n");
    const title = chunk.slice(0, newline).trim();
    const def = CASE_STUDY_SECTIONS.find((s) => s.title === title);
    if (!def) continue; // content:check reports unknown headings
    const raw = chunk.slice(newline + 1).trim();
    const placeholderOnly = !hasContent(stripPlaceholders(raw));
    const body = isProduction ? stripPlaceholders(raw) : raw;
    if (isProduction && placeholderOnly) continue;
    sections.push({ id: def.id, title: def.title, body, placeholderOnly });
  }

  return { meta, sections };
}

/** Hide "[FILL IN]" values (e.g. timeline) from production overviews. */
export const showValue = (value?: string) =>
  Boolean(value && value.trim() !== "" && !(isProduction && value.includes(PLACEHOLDER)));

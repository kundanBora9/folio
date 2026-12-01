#!/usr/bin/env node
/**
 * npm run content:check
 * Validates everything in /content before a build. Errors fail the run (and the
 * build); [FILL IN] placeholders are listed as warnings so nothing ships by accident.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compile } from "@mdx-js/mdx";

const root = process.cwd();
const content = path.join(root, "content");
const errors = [];
const warnings = [];
const PLACEHOLDER = "[FILL IN]";
const error = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);
const rel = (p) => path.relative(root, p).replaceAll("\\", "/");
const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    error(rel(file), `invalid JSON (${e.message})`);
    return null;
  }
};
const publicFileExists = (src) => fs.existsSync(path.join(root, "public", src.replace(/^\//, "")));
const countPlaceholders = (text) => text.split(PLACEHOLDER).length - 1;

// Section titles come from the same file the site uses.
const sectionsSource = fs.readFileSync(path.join(root, "lib", "case-study-sections.ts"), "utf8");
const SECTION_TITLES = [...sectionsSource.matchAll(/title: "([^"]+)"/g)].map((m) => m[1]);

// ---- profile.json ----------------------------------------------------------
const profileFile = path.join(content, "profile.json");
const profile = readJson(profileFile);
if (profile) {
  for (const key of ["name", "first_name", "role", "tagline", "location", "email", "projects_delivered", "availability"]) {
    if (!profile[key]) error("content/profile.json", `missing "${key}"`);
  }
  for (const key of ["background", "surface", "secondary", "violet", "lavender", "accent", "glowBlue"]) {
    if (!/^#[0-9a-f]{6}$/i.test(profile.site?.colors?.[key] ?? "")) error("content/profile.json", `site.colors.${key} must be a #RRGGBB hex`);
  }
  for (const job of profile.employment ?? []) {
    if (!/^\d{4}-\d{2}$/.test(job.start)) error("content/profile.json", `employment "${job.company}" start must be YYYY-MM`);
    if (job.end !== null && !/^\d{4}-\d{2}$/.test(job.end)) error("content/profile.json", `employment "${job.company}" end must be YYYY-MM or null`);
  }
  if (profile.cv_path && !publicFileExists(profile.cv_path)) warn("content/profile.json", `CV not found at public${profile.cv_path}`);
  if (!profile.social?.instagram) warn("content/profile.json", "social.instagram is empty (hidden on the site)");
}

// ---- categories ------------------------------------------------------------
const categories = readJson(path.join(content, "categories.json"))?.categories ?? [];
const categoryIds = new Set(categories.map((c) => c.id));

// ---- projects --------------------------------------------------------------
const projectsDir = path.join(content, "projects");
const projects = [];
const seenOrder = new Map();
for (const name of fs.readdirSync(projectsDir).filter((f) => f.endsWith(".json"))) {
  const file = `content/projects/${name}`;
  const p = readJson(path.join(projectsDir, name));
  if (!p) continue;
  projects.push(p);

  for (const key of ["slug", "name", "url", "category", "kind", "description", "built_at", "my_role", "delivered_as"]) {
    if (typeof p[key] !== "string" || p[key].trim() === "") error(file, `missing "${key}"`);
  }
  if (p.slug && `${p.slug}.json` !== name) error(file, `slug "${p.slug}" must match the file name`);
  if (p.url && !/^https:\/\//.test(p.url)) error(file, "url must start with https://");
  if (p.category && !categoryIds.has(p.category)) error(file, `unknown category "${p.category}" (use one of: ${[...categoryIds].join(", ")})`);
  if (!Array.isArray(p.tech) || p.tech.length === 0) error(file, "tech must be a non-empty array");
  if (!Array.isArray(p.surfaces)) error(file, "surfaces must be an array");
  if (typeof p.featured !== "boolean") error(file, "featured must be true or false");
  if (typeof p.order !== "number") error(file, "order must be a number");
  else if (seenOrder.has(p.order)) error(file, `order ${p.order} is also used by ${seenOrder.get(p.order)}`);
  else seenOrder.set(p.order, file);
  if (p.thumbnail && !publicFileExists(p.thumbnail)) error(file, `thumbnail not found: public${p.thumbnail}`);
  if (!p.thumbnail) warn(file, "no thumbnail yet (placeholder shown)");

  const placeholders = countPlaceholders(JSON.stringify(p));
  if (placeholders) warn(file, `${placeholders} ${PLACEHOLDER}`);
}

// ---- case studies ----------------------------------------------------------
const studiesDir = path.join(content, "case-studies");
const studies = fs.existsSync(studiesDir) ? fs.readdirSync(studiesDir).filter((f) => f.endsWith(".mdx")) : [];
for (const p of projects.filter((p) => p.featured)) {
  if (!studies.includes(`${p.slug}.mdx`)) error(`content/projects/${p.slug}.json`, `featured, but content/case-studies/${p.slug}.mdx is missing`);
}

for (const name of studies) {
  const file = `content/case-studies/${name}`;
  const raw = fs.readFileSync(path.join(studiesDir, name), "utf8").replace(/\r\n/g, "\n");
  const { data, content: body } = matter(raw);
  const slug = name.replace(/\.mdx$/, "");

  if (data.slug !== slug) error(file, `frontmatter slug "${data.slug}" must be "${slug}"`);
  const project = projects.find((p) => p.slug === slug);
  if (!project) error(file, `no matching content/projects/${slug}.json`);
  else if (!project.featured) warn(file, "project is not featured, so this case study is not published");
  for (const key of ["client", "industry", "summary"]) {
    if (!data[key]) error(file, `frontmatter is missing "${key}"`);
  }
  for (const group of ["platform_figures", "client_figures"]) {
    if (data[group] === undefined) continue;
    if (!Array.isArray(data[group])) error(file, `${group} must be a list`);
    else data[group].forEach((f, i) => (!f.value || !f.label) && error(file, `${group}[${i}] needs value and label`));
  }

  // Headings: only template sections, in template order.
  const headings = [...body.matchAll(/^## +(.+)$/gm)].map((m) => m[1].trim());
  let last = -1;
  for (const h of headings) {
    const index = SECTION_TITLES.indexOf(h);
    if (index === -1) error(file, `unknown section "## ${h}" (allowed: ${SECTION_TITLES.join(", ")})`);
    else if (index < last) error(file, `section "## ${h}" is out of template order`);
    else last = index;
  }

  // Image paths used in components must exist.
  for (const m of body.matchAll(/\b(src|before|after)="([^"]+)"/g)) {
    if (!publicFileExists(m[2])) error(file, `${m[1]}="${m[2]}" not found in /public`);
  }

  // MDX must compile.
  try {
    await compile(body);
  } catch (e) {
    error(file, `MDX does not compile: ${e.message}`);
  }

  const placeholders = countPlaceholders(raw);
  if (placeholders) warn(file, `${placeholders} ${PLACEHOLDER} (hidden on the live site until filled)`);
}

// ---- report ----------------------------------------------------------------
const featured = projects.filter((p) => p.featured).length;
console.log(`content:check  ${projects.length} projects, ${featured} featured, ${studies.length} case studies`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  errors.forEach((e) => console.error(`  x ${e}`));
  process.exit(1);
}
console.log("\nNo errors.");

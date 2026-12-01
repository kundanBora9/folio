/**
 * The case study template. MDX files use these exact `##` headings, in this order
 * (any can be left out). Shared by the page and scripts/content-check.mjs.
 */
export const CASE_STUDY_SECTIONS = [
  { id: "brief", title: "Client brief and notes" },
  { id: "problem", title: "Problem statement" },
  { id: "planning", title: "Research and planning" },
  { id: "design", title: "UI/UX design" },
  { id: "frontend", title: "Frontend (public website)" },
  { id: "dashboard", title: "User and agent dashboard" },
  { id: "admin", title: "Admin backend" },
  { id: "staff", title: "Staff panel" },
  { id: "management", title: "Site management" },
  { id: "challenges", title: "Challenges and solutions" },
  { id: "results", title: "Results and impact" },
  { id: "deployment", title: "Deployment" },
] as const;

export const PLACEHOLDER = "[FILL IN]";

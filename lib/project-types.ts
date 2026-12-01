// Types and pure helpers that are safe to import from client components.

export type CategoryId = "travel" | "hospitality" | "weddings" | "business";

export type Project = {
  slug: string;
  name: string;
  url: string;
  category: CategoryId;
  /** Short human label for the kind of business, e.g. "B2B visa platform" */
  kind: string;
  description: string;
  tech: string[];
  featured: boolean;
  order: number;
  /** Parts of the product that are visible/verifiable, e.g. "Agent dashboard" */
  surfaces: string[];
  /** Path under /public, empty until a real screenshot is added */
  thumbnail: string;
  /** Where the work was done (company name) */
  built_at: string;
  /** What I personally did; "[FILL IN]" until confirmed */
  my_role: string;
  /** Optional credit for others, e.g. design or project management */
  team_note: string;
  /** e.g. "employee at Hash9digital" or "freelance" */
  delivered_as: string;
};

export type Service = { slug: string; title: string; summary: string; includes: string[] };
export type ProcessStep = { title: string; summary: string; outcome: string };
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project: string;
  placeholder?: boolean;
};

/** "visafir.com" from "https://visafir.com/" for display. */
export const displayDomain = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

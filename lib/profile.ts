import data from "@/content/profile.json";

export type Employment = {
  company: string;
  company_url: string;
  title: string;
  /** "YYYY-MM" */
  start: string;
  end: string | null;
  current: boolean;
  summary: string;
  highlights: string[];
};

export type Education = { title: string; school: string; start: string; end: string };

export type Profile = {
  name: string;
  first_name: string;
  role: string;
  subtitle: string;
  tagline: string;
  location: string;
  experience_years: number;
  projects_delivered: string;
  email: string;
  phone: string;
  whatsapp: string;
  social: { linkedin: string; github: string; instagram: string };
  cv_path: string;
  availability: string;
  site_previous: string;
  employment: Employment[];
  education: Education[];
  /** Grouped skills, e.g. { "Backend": ["Core PHP", ...] } */
  skills: Record<string, string[]>;
  site: {
    url: string;
    title: string;
    description: string;
    accent_color: string;
    /** The brand palette. Every colour on the site derives from these seven. */
    colors: {
      background: string;
      surface: string;
      secondary: string;
      violet: string;
      lavender: string;
      accent: string;
      glowBlue: string;
    };
    ga4_id: string;
  };
};

/** The single source of truth for everything personal on the site. */
export const profile: Profile = data;

/** The current employer, if any (used for "Built at ..." defaults and copy). */
export const currentJob = () => profile.employment.find((job) => job.current);

/** Social links that have a URL, in display order. Empty ones are hidden. */
export function socialLinks() {
  const { linkedin, github, instagram } = profile.social;
  return [
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    { label: "Instagram", href: instagram },
  ].filter((link) => link.href.trim() !== "");
}

/** "2024-10" → "Oct 2024"; null → "Present". */
export function formatMonth(value: string | null) {
  if (!value) return "Present";
  const [year, month] = value.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[month - 1]} ${year}`;
}

export const whatsappHref = () => `https://wa.me/${profile.whatsapp}`;
export const phoneHref = () => `tel:${profile.phone.replace(/\s+/g, "")}`;
export const mailHref = () => `mailto:${profile.email}`;

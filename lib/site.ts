import { profile } from "@/lib/profile";

/**
 * Resolve the public site URL without hardcoding a domain.
 * Order: NEXT_PUBLIC_SITE_URL → profile.site.url → Vercel production URL → localhost.
 * Adding a custom domain later means setting one env var.
 */
export function siteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    profile.site.url,
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
    process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
  ];
  const url = candidates.find((value) => value && value.trim() !== "");
  return (url || "http://localhost:3000").replace(/\/$/, "");
}

export const navLinks = [
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
] as const;

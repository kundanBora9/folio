import { profile } from "@/lib/profile";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${profile.name}, ${profile.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: profile.availability, title: profile.name, subtitle: profile.tagline });
}

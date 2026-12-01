import { profile } from "@/lib/profile";

/*
  Colour values for the few places that can't read CSS variables (browser
  theme-color metadata, Open Graph images, icons). The brand palette comes
  from profile.json; the text and light-background values mirror the tokens
  in app/globals.css. Keep the two in sync.
*/
export const brand = profile.site.colors;

export const textColors = {
  heading: "#F5F5F7",
  body: "#C9C6D3",
  muted: "#8F8A9E",
} as const;

/** Off-white background of the light theme (mirrors --bg in globals.css). */
export const lightBackground = "#F7F5FC";

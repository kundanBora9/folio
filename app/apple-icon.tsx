import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";
import { brand } from "@/lib/theme";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: initials in cyan on the brand black (iOS rounds the corners). */
export default function AppleIcon() {
  const initials = profile.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: brand.background,
          backgroundImage: `radial-gradient(circle at 70% 25%, ${brand.violet} 0%, ${brand.background} 70%)`,
          color: brand.accent,
          fontSize: 88,
          fontWeight: 800,
          letterSpacing: -4,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}

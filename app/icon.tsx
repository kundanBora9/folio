import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";
import { brand } from "@/lib/theme";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: initials in cyan on the brand black. */
export default function Icon() {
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
          borderRadius: 14,
          color: brand.accent,
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -2,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}

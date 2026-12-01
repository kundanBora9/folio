import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";
import { brand, textColors } from "@/lib/theme";

export const ogSize = { width: 1200, height: 630 };

/**
 * Loads a Google font for the OG image, subset to the characters used. Runs at
 * build time; if Google Fonts can't be reached the image falls back to the
 * default font instead of failing the build.
 */
async function loadFont(family: string, weight: number, text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

const shorten = (value: string, max: number) => (value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value);

/**
 * Shared Open Graph card: black background, amethyst glow, a cyan seam at the
 * right edge (echoing the preloader), a large title and a footer line.
 * Colours come from profile.json.
 */
export async function renderOg({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  const { background, secondary, violet, accent, glowBlue } = brand;
  const shortSubtitle = shorten(subtitle, 150);
  // Headings in Space Grotesk, everything else in Inter (the site's two fonts).
  // Both are needed: once any font is supplied, Satori uses only supplied fonts.
  const [heading, body] = await Promise.all([
    loadFont("Space+Grotesk", 700, `${title}${profile.name}`),
    loadFont("Inter", 400, `${eyebrow}${shortSubtitle}${profile.role}`),
  ]);
  const fontsReady = Boolean(heading && body);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: background,
          backgroundImage: `radial-gradient(circle at 88% 22%, ${violet} 0%, transparent 34%), radial-gradient(circle at 80% 30%, ${secondary} 0%, ${background} 64%)`,
          color: textColors.heading,
          fontFamily: fontsReady ? "Inter" : "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 48,
            top: 48,
            bottom: 48,
            width: 3,
            borderRadius: 3,
            backgroundImage: `linear-gradient(transparent, ${accent}, transparent)`,
            boxShadow: `0 0 24px ${glowBlue}`,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: textColors.body }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: accent }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", paddingRight: 60 }}>
          <div
            style={{
              fontFamily: fontsReady ? "Space Grotesk" : "sans-serif",
              fontSize: title.length > 18 ? 96 : 120,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: textColors.body, lineHeight: 1.35 }}>{shortSubtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", paddingRight: 60, fontSize: 26, color: textColors.muted }}>
          {/* Name in the footer only when the title is something else (avoids repeating it) */}
          <span style={{ fontFamily: fontsReady ? "Space Grotesk" : "sans-serif", fontWeight: 700, color: textColors.heading }}>
            {title === profile.name ? "Portfolio" : profile.name}
          </span>
          <span style={{ color: accent }}>{profile.role}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts:
        heading && body
          ? [
              { name: "Space Grotesk", data: heading, weight: 700, style: "normal" },
              { name: "Inter", data: body, weight: 400, style: "normal" },
            ]
          : undefined,
    },
  );
}

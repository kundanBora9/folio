import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import type { CSSProperties } from "react";
import "./globals.css";
import { profile } from "@/lib/profile";
import { siteUrl } from "@/lib/site";
import { brand, lightBackground } from "@/lib/theme";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnimationProvider } from "@/components/motion/AnimationProvider";
import { Preloader } from "@/components/motion/Preloader";
import { JsonLd } from "@/components/seo/JsonLd";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
// Headlines: Instrument Serif (one weight, regular + italic for the accent word).
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: profile.site.title, template: `%s | ${profile.name}` },
  description: profile.site.description,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
    title: profile.site.title,
    description: profile.site.description,
  },
  twitter: { card: "summary_large_image", title: profile.site.title, description: profile.site.description },
  robots: { index: true, follow: true },
};

const ga4 = profile.site.ga4_id.trim();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: brand.background },
    { media: "(prefers-color-scheme: light)", color: lightBackground },
  ],
};

/* Runs before first paint:
   1. applies a saved light theme so it never flashes dark (server renders dark);
   2. adds `motion` when JS runs and reduced motion is off, enabling the hidden
      "before" states of animations (no-JS and reduced-motion users never get them);
   3. shows the preloader on the first page of a session;
   4. safety net: if animations haven't started after 4s, show everything. */
const headScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");
try{if(!sessionStorage.getItem("kb-preloaded"))d.classList.add("is-preloading")}catch(e){}
setTimeout(function(){if(!window.__animReady)d.classList.remove("motion","is-preloading")},4000)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
      style={
        {
          "--ink": brand.background,
          "--surface-base": brand.surface,
          "--brand-deep": brand.secondary,
          "--violet": brand.violet,
          "--lavender": brand.lavender,
          "--accent-base": brand.accent,
          "--glow-blue": brand.glowBlue,
        } as CSSProperties
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Preloader />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-[var(--radius-sm)] bg-accent-fill px-4 py-2 text-sm font-medium text-on-accent transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <AnimationProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </AnimationProvider>
        <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
        {/* Google Analytics 4: only loaded when profile.site.ga4_id is set */}
        {ga4 && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(ga4)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Device mockup for case-study screenshots, used in MDX:
 *   <Screenshot src="/images/visafir/home.webp" label="Visafir homepage" device="desktop" />
 * Without `src` it shows a labelled placeholder in development and nothing in production.
 */
export function Screenshot({
  src,
  label,
  device = "desktop",
}: {
  src?: string;
  label: string;
  device?: "desktop" | "mobile";
}) {
  if (!src && isProduction) return null;
  const mobile = device === "mobile";

  return (
    <figure className={`my-10 ${mobile ? "mx-auto max-w-[17rem]" : ""}`}>
      <Parallax speed={mobile ? 6 : 3}>
      <div
        className={`overflow-hidden border border-line bg-surface shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--brand-deep)_80%,transparent)] ${
          mobile ? "rounded-[2rem] p-2" : "rounded-[var(--radius-md)]"
        }`}
      >
        {!mobile && (
          <div className="flex gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
          </div>
        )}
        <div className={`relative ${mobile ? "aspect-[9/19] overflow-hidden rounded-[1.6rem]" : "aspect-[16/10]"}`}>
          {src ? (
            <Image
              src={src}
              alt={label}
              fill
              sizes={mobile ? "272px" : "(min-width: 1024px) 760px, 100vw"}
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-line bg-[radial-gradient(80%_80%_at_80%_10%,var(--brand-deep),var(--surface)_70%)] p-6 text-center text-sm text-muted">
              Screenshot placeholder: add src to show it
            </div>
          )}
        </div>
      </div>
      </Parallax>
      <figcaption className="mt-3 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}

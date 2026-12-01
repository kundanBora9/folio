import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost";

// Buttons use Space Grotesk in small uppercase (ui-type).
const base =
  "group ui-type inline-flex items-center justify-center gap-2 rounded-full px-7 h-12 transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out)] active:scale-[0.97]";

const variants: Record<Variant, string> = {
  // soft cyan glow at rest, stronger on hover
  primary:
    "bg-accent-fill text-on-accent shadow-[0_0_26px_-10px_var(--glow)] hover:bg-accent-fill-hover hover:shadow-[0_0_34px_-6px_var(--glow)]",
  ghost: "edge text-heading",
};

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

/**
 * Link styled as a button. Internal routes use next/link; external URLs,
 * mailto/tel and files (e.g. the CV PDF) use a plain <a>.
 * http(s) links open in a new tab.
 */
export function ButtonLink({ variant = "primary", className = "", children, href, ...rest }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const isHttp = /^https?:/.test(href);
  // Hash links stay plain anchors so Lenis can scroll to them smoothly.
  const isPlain = isHttp || /^(mailto:|tel:|#)/.test(href) || /\.[a-z0-9]+$/i.test(href);

  if (isPlain) {
    return (
      <a
        href={href}
        className={classes}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

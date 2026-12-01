import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Children, isValidElement } from "react";
import { PLACEHOLDER } from "@/lib/case-study-sections";
import { Screenshot } from "@/components/case-study/Screenshot";
import { BeforeAfter } from "@/components/case-study/BeforeAfter";

/** Flatten children to text so we can spot "[FILL IN]" placeholders. */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");
}

// Placeholders render with a dashed outline in development so they're easy to spot.
// (Production strips them in lib/case-studies.ts before compiling.)
const placeholderClass = "rounded-[var(--radius-sm)] border border-dashed border-accent/60 bg-accent-soft px-3 py-2 text-heading";

export const mdxComponents = {
  h3: (props: ComponentPropsWithoutRef<"h3">) => <h3 className="mt-12 text-xl" {...props} />,
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p className={`measure mt-5 text-text ${textOf(children).includes(PLACEHOLDER) ? placeholderClass : ""}`} {...props}>
      {children}
    </p>
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => <ul className="measure mt-5 space-y-2.5" {...props} />,
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => {
    const placeholder = textOf(children).includes(PLACEHOLDER);
    return (
      <li className={`flex gap-3 text-text ${placeholder ? placeholderClass : ""}`} {...props}>
        {!placeholder && <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />}
        <span>{children}</span>
      </li>
    );
  },
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a className="link-underline text-accent" target="_blank" rel="noopener noreferrer" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold text-heading" {...props} />,
  Screenshot,
  BeforeAfter,
};

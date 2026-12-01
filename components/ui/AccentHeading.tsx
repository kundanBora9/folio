import type { ElementType, ReactNode } from "react";
import { SplitHeading } from "@/components/motion/SplitHeading";

/**
 * Wraps exactly one word of `text` in the italic accent style
 * (lavender on dark, violet on light).
 * - `accent` picks the word; it must appear in `text` as a whole word.
 * - Without `accent`, the last word is used (e.g. a project name like "MVTS India").
 * - If the word isn't found, the text is returned unchanged.
 */
export function accentize(text: string, accent?: string): ReactNode {
  const word = accent ?? text.trim().split(/\s+/).pop()?.replace(/[.,!?;:]+$/, "");
  if (!word) return text;
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`(^|[^\\p{L}])(${escaped})(?=$|[^\\p{L}])`, "u").exec(text);
  if (!match) return text;
  const start = match.index + match[1].length;
  return (
    <>
      {text.slice(0, start)}
      <em className="accent-word">{word}</em>
      {text.slice(start + word.length)}
    </>
  );
}

type Props = {
  text: string;
  /** The single word to set in italic lavender. Defaults to the last word. */
  accent?: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Split-text reveal: "lines" (default), "chars", or false for a static heading */
  split?: "lines" | "chars" | false;
  /** Play with the page intro instead of on scroll */
  intro?: boolean;
  delay?: number;
};

/**
 * Serif headline with one italic accent word, e.g. "A Deeper *Kind* of Beauty".
 * Animates through the existing SplitHeading reveal unless `split={false}`.
 */
export function AccentHeading({ text, accent, as = "h2", className, id, split = "lines", intro, delay }: Props) {
  const content = accentize(text, accent);
  if (split === false) {
    const Tag = as;
    return (
      <Tag id={id} className={className}>
        {content}
      </Tag>
    );
  }
  return (
    <SplitHeading as={as} id={id} by={split} intro={intro} delay={delay} className={className}>
      {content}
    </SplitHeading>
  );
}

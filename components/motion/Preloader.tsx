import { profile } from "@/lib/profile";

// Accent word on the preloader is always lavender: its background is always black.
const [first, ...rest] = profile.name.split(" ");

/*
  First-visit preloader: name + a large 0 → 100% counter, then the screen
  splits open down a cyan seam.

  - Server-rendered so it paints with the first frame. The name is visible
    immediately (it only moves, it isn't masked), so it counts for LCP.
  - The counter and seam are CSS animations (the number is an animated
    @property integer shown through a CSS counter), so they run before JS loads.
  - Only displayed when the inline head script adds `is-preloading`
    (JS on, full motion, first page of the session).
  - AnimationProvider plays the exit and starts the page intro. The halves
    have no Tailwind translate-* classes, so GSAP's transforms don't stack.
*/
export function Preloader() {
  return (
    <div id="preloader" aria-hidden="true" className="preloader fixed inset-0 z-[100] overflow-hidden">
      <span data-pre-half className="pre-half absolute inset-y-0 left-0 w-1/2" />
      <span data-pre-half className="pre-half pre-half-right absolute inset-y-0 right-0 w-1/2" />
      <span data-pre-seam className="pre-seam absolute inset-y-0 left-[calc(50%-0.5px)] w-px" />

      <div data-pre-content className="wrap relative flex h-full flex-col justify-end pb-[10vh]">
        {/* No flex-wrap: the counter's text grows from 0% to 100%, so wrapping would shift layout.
            Stacked on mobile, one row from sm up, and the counter has a fixed width. */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div>
            <p className="pre-name display text-on-dark!">
              {rest.length ? (
                <>
                  {first} <em className="italic text-lavender">{rest.join(" ")}</em>
                </>
              ) : (
                profile.name
              )}
            </p>
            <p className="pre-role label mt-5 text-on-dark-muted">{profile.role}</p>
          </div>
          <p className="pre-count w-[3em] shrink-0 font-display leading-none sm:text-right tracking-[-0.01em] tabular-nums text-cyan" />
        </div>
      </div>
    </div>
  );
}

"use client";

/*
  Page intros (hero split text etc.) wait until nothing is covering the page:
  the preloader on the first visit, or the transition overlay on navigation.
  AnimationProvider dispatches INTRO_EVENT the moment the cover starts leaving.

  The intro is a remembered state, not just an event: the cover keeps its
  `is-preloading` / `is-transitioning` class until it has fully left, so a
  component that mounts (or re-mounts, e.g. React Strict Mode or late
  hydration) after the event but before the class is removed must still play.
*/
export const INTRO_EVENT = "kb:intro";

let introStarted = false;

const covered = () => {
  const cl = document.documentElement.classList;
  return cl.contains("is-preloading") || cl.contains("is-transitioning");
};

/** Run `cb` once the page is uncovered. Returns a cancel function for cleanup. */
export function whenIntroReady(cb: () => void): () => void {
  if (introStarted || !covered()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(INTRO_EVENT, handler, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, handler);
}

/** A new cover (page transition) is going up: intros wait for the next dispatch. */
export const resetIntro = () => {
  introStarted = false;
};

export const dispatchIntro = () => {
  introStarted = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
};

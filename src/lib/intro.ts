/**
 * Shared first-visit intro gate (PROJECT CRIMSON).
 *
 * One decision, made once per page load and memoised here, drives all three
 * first-visit pieces so they can never disagree:
 *   - OpeningCurtain (the "幕開け" title card + curtain parting)
 *   - Hero text intro (`.hero-anim`)
 *   - MosaicField resolution intro (`--resolve` 0 → 0.45 → scroll → 1)
 *
 * The opening plays only on the first home load of a session and never for
 * `prefers-reduced-motion`. The curtain signals completion through
 * `finishOpening()`: it sets `data-opening="done"` on <html> and dispatches
 * OPENING_DONE_EVENT. Consumers use `onOpeningDone()` — it fires immediately
 * if the signal already happened, and has a safety timeout so a missing
 * curtain can never leave the hero waiting forever.
 *
 * Nothing here hides content during SSR: with no JS, `openingWillPlay()` is
 * simply never called and every piece renders in its settled state.
 */

export const INTRO_KEY = "autonomia-crimson-intro";
export const OPENING_DONE_EVENT = "autonomia:opening-done";

/** Safety net: hero/mosaic start on their own if no signal arrives. */
const SAFETY_MS = 3000;

let decided: boolean | null = null;
let seenCache: boolean | null = null;

export function introSeen(): boolean {
  if (typeof window === "undefined") return false;
  if (seenCache !== null) return seenCache;
  try {
    seenCache = window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    seenCache = false;
  }
  return seenCache;
}

export function markIntroSeen(): void {
  seenCache = true;
  try {
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage unavailable — the memoised decision still holds for this load */
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True when the opening curtain (and with it the hero/mosaic intros) plays. */
export function openingWillPlay(): boolean {
  if (typeof window === "undefined") return false;
  if (decided !== null) return decided;
  decided = !introSeen() && !prefersReducedMotion();
  return decided;
}

/** Called by the curtain when it has fully parted (or was skipped). */
export function finishOpening(): void {
  if (typeof window === "undefined") return;
  if (document.documentElement.dataset.opening === "done") return;
  document.documentElement.dataset.opening = "done";
  window.dispatchEvent(new Event(OPENING_DONE_EVENT));
}

export function openingIsDone(): boolean {
  if (typeof window === "undefined") return false;
  return document.documentElement.dataset.opening === "done";
}

/**
 * Run `cb` once the opening has finished. Fires synchronously when the
 * signal already happened; otherwise waits for the event, with a safety
 * timeout. Returns a cleanup function.
 */
export function onOpeningDone(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (openingIsDone()) {
    cb();
    return () => {};
  }
  let fired = false;
  const run = () => {
    if (fired) return;
    fired = true;
    cb();
  };
  const timer = window.setTimeout(run, SAFETY_MS);
  window.addEventListener(OPENING_DONE_EVENT, run, { once: true });
  return () => {
    window.removeEventListener(OPENING_DONE_EVENT, run);
    window.clearTimeout(timer);
  };
}

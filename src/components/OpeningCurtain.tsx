"use client";

import { useEffect, useRef, useState } from "react";
import { loc, type Locale } from "@/lib/i18n";
import { finishOpening, markIntroSeen, openingWillPlay } from "@/lib/intro";

/**
 * Opening curtain — "幕開け" (PROJECT CRIMSON).
 *
 * A game-title-card / theatre-curtain opening for the home page, played
 * once per session (shared gate: src/lib/intro.ts):
 *
 *   Stage 0 — blackout title card: "PROJECT AUTONOMIA" (mono), then
 *             "TAKAHITO YUMITA", a thin crimson line, the brand line.
 *   Stage 1 — the blackout splits into two curtain panels edged by a
 *             crimson seam; panels slide outward over the cinematic
 *             token (900ms) while the seam dissolves.
 *   Stage 2 — handoff: 300ms into the parting, `finishOpening()` fires so
 *             the hero text intro and the mosaic resolution begin while
 *             the panels still cover the edges; the overlay unmounts
 *             when the panels are fully out.
 *
 * Total overlay time ≈ 650ms + 900ms ≈ 1.55s. Any pointerdown, keydown,
 * wheel or touch skips instantly to the settled state. Scroll is locked
 * only while the overlay is up and always released (end / skip / unmount).
 *
 * The component renders nothing on the server and nothing until its mount
 * effect decides to play, so no-JS, session revisits and
 * prefers-reduced-motion never see it and hero HTML is untouched.
 *
 * Screenshot hooks (no effect without the param): `?opening=preview`
 * replays the sequence ignoring the session gate; `?opening=title` /
 * `?opening=parting` freeze the title / mid-parting stage.
 */

const TITLE_MS = 650;
const PART_MS = 900; // --motion-cinematic
const HANDOFF_MS = 300;

type Phase = "title" | "parting" | "frozen-title" | "frozen-parting";

export default function OpeningCurtain({ locale }: { locale: Locale }) {
  const [phase, setPhase] = useState<Phase | null>(null);
  const timers = useRef<number[]>([]);
  const finished = useRef(false);
  const finishRef = useRef<(() => void) | null>(null);
  const locked = useRef(false);
  const prevOverflow = useRef<{ html: string; body: string } | null>(null);

  useEffect(() => {
    const lockScroll = () => {
      if (locked.current) return;
      locked.current = true;
      prevOverflow.current = {
        html: document.documentElement.style.overflow,
        body: document.body.style.overflow,
      };
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    };
    const unlockScroll = () => {
      if (!locked.current) return;
      locked.current = false;
      if (prevOverflow.current) {
        document.documentElement.style.overflow = prevOverflow.current.html;
        document.body.style.overflow = prevOverflow.current.body;
        prevOverflow.current = null;
      }
    };
    const clearTimers = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    /** Signal the hero/mosaic, mark the session, remove the overlay. */
    const finish = () => {
      // (hooked up below so the SKIP button can call the same routine)
      if (finished.current) return;
      finished.current = true;
      clearTimers();
      finishOpening();
      markIntroSeen();
      unlockScroll();
      setPhase(null);
    };
    finishRef.current = finish;
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };

    const mode = new URLSearchParams(window.location.search).get("opening");

    // Frozen stages for deterministic screenshots: no timers, no lock.
    if (mode === "title" || mode === "parting") {
      const raf = requestAnimationFrame(() =>
        setPhase(mode === "title" ? "frozen-title" : "frozen-parting")
      );
      const dismiss = () => finish();
      window.addEventListener("pointerdown", dismiss);
      window.addEventListener("keydown", dismiss);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointerdown", dismiss);
        window.removeEventListener("keydown", dismiss);
        unlockScroll();
      };
    }

    if (mode !== "preview" && !openingWillPlay()) return; // settled visit

    const raf = requestAnimationFrame(() => setPhase("title"));
    lockScroll();
    later(() => setPhase("parting"), TITLE_MS);
    later(() => {
      // Handoff: hero intro + mosaic resolution start while the panels
      // are still parting over the edges of the frame.
      finishOpening();
      markIntroSeen();
    }, TITLE_MS + HANDOFF_MS);
    later(finish, TITLE_MS + PART_MS);

    const skip = () => finish();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      clearTimers();
      unlockScroll();
    };
  }, []);

  if (phase === null) return null;

  const parting = phase === "parting" || phase === "frozen-parting";
  const frozen = phase === "frozen-parting";

  return (
    <div
      className="opening-curtain"
      data-opening-phase={phase}
      role="presentation"
    >
      <div
        aria-hidden="true"
        className={`curtain-panel curtain-panel-left${parting ? " is-parting" : ""}${frozen ? " is-frozen" : ""}`}
      />
      <div
        aria-hidden="true"
        className={`curtain-panel curtain-panel-right${parting ? " is-parting" : ""}${frozen ? " is-frozen" : ""}`}
      />
      <div
        aria-hidden="true"
        className={`curtain-seam${parting ? " is-parting" : ""}${frozen ? " is-frozen" : ""}`}
      />
      <div className={`curtain-card${parting ? " is-parting" : ""}`}>
        <p className="curtain-wordmark font-mono">
          Project <span className="text-[#ff354d]">Autonomia</span>
        </p>
        <p className="curtain-title font-serif">Takahito Yumita</p>
        <span aria-hidden="true" className="curtain-line" />
        <p className="curtain-brand font-mono">
          Research in the field. Build for humanity.
        </p>
        <p className="curtain-name font-mono">
          {locale === "ja" ? "弓田隆仁 — Takahito Yumita" : "Takahito Yumita"}
        </p>
      </div>
      <button
        type="button"
        autoFocus
        onClick={() => {
          if (finishRef.current) finishRef.current();
          else {
            finishOpening();
            markIntroSeen();
            setPhase(null);
          }
        }}
        aria-label={loc(locale, "オープニングをスキップ", "Skip opening")}
        className="curtain-skip font-mono"
      >
        Skip <span aria-hidden="true">▸</span>
      </button>
    </div>
  );
}

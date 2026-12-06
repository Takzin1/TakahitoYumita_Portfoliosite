"use client";

import { useEffect, useRef } from "react";
import { onOpeningDone, openingWillPlay, prefersReducedMotion } from "@/lib/intro";

/**
 * Mosaic resolution field (PROJECT CRIMSON — "from field noise to clarity").
 *
 * A two-layer SVG mosaic in the hero: a coarse, blurred tile layer cross-fades
 * into a fine, sharp tile grid while a crimson node-and-line path (the
 * "knowledge line") draws itself through the field. The whole effect is
 * driven by a single CSS variable, `--resolve` (0 = noise, 1 = clarity):
 *
 *   - Intro (first home load of a session only): the field holds at 0
 *     behind the opening curtain, then — from the curtain's handoff
 *     signal (src/lib/intro.ts) — resolve animates 0 → 0.45 over ~1.1s
 *     with rAF + ease-out, in step with the hero text intro.
 *   - Scroll: within the first ~100vh, resolve continues 0.45 → 1 (with a
 *     lag curve, so the sharpening stays visible while scrolling) and then
 *     stops. There is no perpetual animation.
 *   - Revisit (sessionStorage gate) / prefers-reduced-motion / no-JS:
 *     resolve stays at its CSS default of 1 — the final, clear state.
 *
 * Only `filter`, `opacity`, `transform` and `stroke-dashoffset` are animated,
 * all derived from the variable in globals.css. Tile geometry is generated
 * from a seeded PRNG, so server and client render identical markup.
 */

const INTRO_MS = 1100;
const INTRO_TARGET = 0.45;

/** Deterministic PRNG (mulberry32) — same output on server and client. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GRAYS = ["#121212", "#161616", "#1a1a1a", "#1e1e1e", "#222222", "#101010"];

interface Tile {
  x: number;
  y: number;
  s: number;
  fill: string;
  opacity: number;
}

interface TileOpts {
  /** Probability a tile belongs to the crimson family (~0.05). */
  crimsonRate: number;
  /** Share of crimson tiles allowed to use the bright primary; rest are deep. */
  brightShare: number;
  grayMin: number;
  grayMax: number;
  crimsonMin: number;
  crimsonMax: number;
}

function buildTiles(
  cols: number,
  rows: number,
  size: number,
  gap: number,
  seed: number,
  opts: TileOpts
): Tile[] {
  const rand = mulberry32(seed);
  const tiles: Tile[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = rand();
      const crimson = rand() < opts.crimsonRate;
      const bright = crimson && rand() < opts.brightShare;
      tiles.push({
        x: c * size,
        y: r * size,
        s: size - gap,
        fill: crimson ? (bright ? "#c8102e" : "#780b20") : GRAYS[Math.floor(v * GRAYS.length)],
        opacity: crimson
          ? opts.crimsonMin + v * (opts.crimsonMax - opts.crimsonMin)
          : opts.grayMin + v * (opts.grayMax - opts.grayMin),
      });
    }
  }
  return tiles;
}

// Fine grid: 16 × 10 tiles of 40px over a 640 × 400 field. Crimson stays
// disciplined (≈8% of tiles, mostly deep) but tile contrast is higher than
// the coarse layer's, so its arrival reads as a real resolution jump.
const FINE = buildTiles(16, 10, 40, 2, 20261206, {
  crimsonRate: 0.08,
  brightShare: 0.35,
  grayMin: 0.3,
  grayMax: 0.78,
  crimsonMin: 0.36,
  crimsonMax: 0.72,
});
// Coarse grid: 5 × 3 blocks of 134px, same field, different seed — large
// tiles with a narrow, higher opacity range, so resolve = 0 reads at a
// glance as an unresolved mosaic. Deep crimson only; strength comes from
// tile size and blur contrast, never from saturating the field red.
const COARSE = buildTiles(5, 3, 134, 4, 112358, {
  crimsonRate: 0.06,
  brightShare: 0,
  grayMin: 0.4,
  grayMax: 0.64,
  crimsonMin: 0.36,
  crimsonMax: 0.52,
});

// Knowledge line: a rising node-and-line path through the fine grid.
const PATH_POINTS: [number, number][] = [
  [24, 336],
  [148, 298],
  [262, 252],
  [382, 188],
  [492, 146],
  [612, 64],
];
const PATH_D = PATH_POINTS.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");

export default function MosaicField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    // Shared gate (src/lib/intro.ts): only the first home load of a
    // session animates; revisits keep the settled final state (CSS
    // default --resolve: 1).
    if (!openingWillPlay()) return;

    const apply = (v: number) => el.style.setProperty("--resolve", v.toFixed(4));
    // Hold the unresolved state behind the opening curtain; the
    // resolution intro starts at the curtain's handoff signal.
    apply(0);

    let teardown: (() => void) | null = null;
    let started = false;
    const startIntro = () => {
      if (started) return;
      started = true;

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
      io.observe(el);

      let raf = 0;
      let introDone = false;
      let introValue = 0;
      const start = performance.now();

      const scrollValue = () => {
        const p = Math.min(Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0), 1);
        // Lag curve (p^1.3): progression trails the scroll slightly, so the
        // sharpening stays perceptible across the whole first viewport
        // instead of snapping to clear in the first few pixels.
        return INTRO_TARGET + (1 - INTRO_TARGET) * Math.pow(p, 1.3);
      };

      const tick = (now: number) => {
        const t = Math.min((now - start) / INTRO_MS, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        introValue = INTRO_TARGET * eased;
        if (visible) apply(Math.max(introValue, scrollValue()));
        if (t < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          introDone = true;
        }
      };
      raf = requestAnimationFrame(tick);

      let scrollTicking = false;
      const onScroll = () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          if (!visible) return;
          if (introDone) apply(Math.max(INTRO_TARGET, scrollValue()));
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      teardown = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", onScroll);
        io.disconnect();
      };
    };

    const off = onOpeningDone(startIntro);
    return () => {
      off();
      teardown?.();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`mosaic-field ${className}`}>
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" focusable="false">
        {/* Coarse, out-of-focus layer — dissolves as resolution rises */}
        <g className="mosaic-coarse">
          {COARSE.map((t, i) => (
            <rect key={i} x={t.x} y={t.y} width={t.s} height={t.s} fill={t.fill} opacity={t.opacity} />
          ))}
        </g>
        {/* Fine, precise layer — sharpens into the final grid */}
        <g className="mosaic-fine">
          {FINE.map((t, i) => (
            <rect key={i} x={t.x} y={t.y} width={t.s} height={t.s} fill={t.fill} opacity={t.opacity} />
          ))}
        </g>
        {/* Hairline grid that only exists at full resolution */}
        <g className="mosaic-gridlines" stroke="#292929" strokeWidth="1">
          {Array.from({ length: 15 }, (_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 40} y1="0" x2={(i + 1) * 40} y2="400" />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 40} x2="640" y2={(i + 1) * 40} />
          ))}
        </g>
        {/* Knowledge line — drawn as the field resolves */}
        <g className="mosaic-path">
          <path d={PATH_D} fill="none" stroke="#c8102e" strokeWidth="2" pathLength={1} />
          {PATH_POINTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === PATH_POINTS.length - 1 ? 5.5 : 3.5} fill="#080808" stroke="#ff354d" strokeWidth="1.5" />
          ))}
        </g>
      </svg>
    </div>
  );
}

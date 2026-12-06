"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Photo mosaic reveal (PROJECT CRIMSON).
 * A 6 × 4 grid of large dark tiles covers the photo; when it scrolls into view the
 * tiles clear in a diagonal sweep (staggered by column + row), like pixels
 * resolving, and the overlay is then removed from the DOM entirely — the
 * photograph underneath is never filtered or altered.
 *
 * Safety:
 * - Tiles are only visible under `html.js` (see globals.css); with JS
 *   disabled or failed, no overlay exists over the photo.
 * - prefers-reduced-motion: tiles are never shown (CSS), photo is plain.
 */
const COLS = 6;
const ROWS = 4;
const SHADES = ["#0c0c0c", "#101010", "#141414", "#181818", "#1c1c1c"];

export default function PhotoMosaic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [clearing, setClearing] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: globals.css hides the overlay entirely; nothing to do.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setGone(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setClearing(true);
            io.disconnect();
            // Remove the overlay once the sweep has fully played out:
            // max stagger (5 + 3) * 40ms + 600ms tile transition + margin.
            window.setTimeout(() => setGone(true), (COLS - 1 + (ROWS - 1)) * 40 + 800);
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`photo-mosaic ${clearing ? "is-clearing" : ""} ${className}`}>
      {children}
      {!gone && (
        <div aria-hidden="true" className="photo-mosaic-overlay">
          {Array.from({ length: COLS * ROWS }, (_, i) => {
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            return (
              <span
                key={i}
                className="photo-tile"
                style={{
                  background: SHADES[(i * 7 + row * 3) % SHADES.length],
                  transitionDelay: `${(col + row) * 40}ms`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

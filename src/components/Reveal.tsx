"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper (PROJECT CRIMSON motion system).
 * - IntersectionObserver adds `.is-visible` once, then unobserves.
 * - Content is only pre-hidden when <html> has the `.js` class, so with
 *   JavaScript disabled or failed, everything remains visible.
 * - prefers-reduced-motion is handled in globals.css (content forced visible).
 * Variants: "up" (fade+rise), "mask" (image clip reveal), "line" (scaleX draw).
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  variant?: "up" | "mask" | "line" | "grow";
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "figure" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls =
    variant === "mask"
      ? "reveal-mask"
      : variant === "line"
        ? "reveal-line"
        : variant === "grow"
          ? "reveal-grow"
          : "reveal";
  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  const Comp = Tag as "div";
  // Mask variant: the clip-path must live on an INNER element. Applying it to
  // the observed element itself deadlocks IntersectionObserver (its clipped
  // intersection ratio stays 0, so it can never reveal).
  if (variant === "mask") {
    return (
      <Comp ref={ref as React.RefObject<HTMLDivElement>} className={`${cls} ${className}`} style={style}>
        <div className="reveal-mask-inner">{children}</div>
      </Comp>
    );
  }
  return (
    <Comp ref={ref as React.RefObject<HTMLDivElement>} className={`${cls} ${className}`} style={style}>
      {children}
    </Comp>
  );
}

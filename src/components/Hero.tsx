"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";
import MosaicField from "@/components/MosaicField";
import { onOpeningDone, openingWillPlay, prefersReducedMotion } from "@/lib/intro";

/**
 * Cinematic hero (PROJECT CRIMSON).
 * Intro sequence (≤ ~1.2s, CSS-driven, never blocks interaction):
 * wordmark fade → crimson rule draws → brand lines mask-rise ("humanity"
 * in crimson) → Japanese line + name fade → CTAs + scroll indicator.
 * Plays only on the first home load of a session (shared gate:
 * src/lib/intro.ts). When the opening curtain plays, the hero first holds
 * its initial states under `.hero-pre` and this intro starts at the
 * curtain's handoff signal; revisits and reduced-motion load settled.
 * Background: fine CSS grid + one restrained crimson radial glow, with a
 * cheap scroll parallax on the backdrop only (rAF-throttled, transform-only,
 * disabled for reduced motion and when offscreen).
 */
export default function Hero({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const ja = locale === "ja";
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Session gate (shared with OpeningCurtain / MosaicField via
  // src/lib/intro.ts): on a first-visit load the opening curtain plays
  // first, so hold the intro's initial states under `.hero-pre` and swap
  // to `.hero-anim` at the curtain's handoff. Revisits and reduced-motion
  // never get either class — everything renders settled.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!openingWillPlay()) return;
    el.classList.add("hero-pre");
    return onOpeningDone(() => {
      el.classList.remove("hero-pre");
      el.classList.add("hero-anim");
    });
  }, []);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(bg);
    const update = () => {
      ticking = false;
      if (!visible) return;
      const y = Math.min(window.scrollY * 0.08, 60);
      bg.style.transform = `translateY(${y}px)`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pb-20 pt-16 md:pb-28 md:pt-24">
      {/* Backdrop: mosaic resolution field + subtle grid + crimson glow.
          The mosaic starts as coarse field noise and resolves into a fine
          grid with a crimson knowledge line (see MosaicField.tsx). */}
      <div ref={bgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 [mask-image:linear-gradient(to_right,transparent_5%,black_55%)]">
          <MosaicField className="absolute inset-y-0 right-0 h-full w-full opacity-60 md:w-[68%] md:opacity-100" />
        </div>
        {/* Legibility scrim: a flat dark veil over the (now stronger) mosaic,
            strongest under the text column, so hero copy stays fully
            readable at every --resolve value. */}
        <div className="absolute inset-0 bg-[#080808]/30 [mask-image:linear-gradient(to_right,black_30%,transparent_78%)]" />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(245,245,245,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,245,0.045) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          className="absolute inset-x-0 top-24 h-px"
          style={{ background: "radial-gradient(closest-side, rgba(200,16,46,0.4), transparent)" }}
        />
      </div>

      <p className="hero-wordmark font-mono text-xs uppercase tracking-[0.3em] text-[#b4b4b4] md:text-sm">
        Project <span className="text-[#ff354d]">Autonomia</span>
      </p>
      <span aria-hidden="true" className="hero-rule mt-6 block h-[2px] w-24 bg-[#c8102e]" />

      <h1 className="mt-10 font-serif text-[2.6rem] leading-[1.12] text-[#f5f5f5] md:text-7xl">
        <span className="hero-mask-line hero-delay-1">
          <span>Research in the field.</span>
        </span>
        <span className="hero-mask-line hero-delay-2">
          <span>
            Build for <span className="text-[#ff354d]">humanity</span>.
          </span>
        </span>
      </h1>

      <div className="hero-fade-late">
        <p className="mt-8 font-serif text-xl text-[#f5f5f5] md:text-2xl">{d.hero.sub}</p>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-[#858585]">
          Takahito Yumita / {ja ? "弓田隆仁" : "Yumita Takahito"}
        </p>
        <p className="mt-2 text-sm text-[#b4b4b4]">{d.hero.eyebrow}</p>
      </div>

      <div className="hero-fade-last">
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href={`/${locale}/projects`}
            className="bg-[#c8102e] px-7 py-3.5 font-mono text-sm uppercase tracking-[0.1em] text-[#f5f5f5] transition-colors duration-[180ms] hover:bg-[#780b20]"
          >
            {d.hero.cta1}
          </Link>
          <Link
            href={`/${locale}/research`}
            className="border border-[#292929] px-7 py-3.5 font-mono text-sm uppercase tracking-[0.1em] text-[#f5f5f5] transition-colors duration-[180ms] hover:border-[#ff354d] hover:text-[#ff354d]"
          >
            {d.hero.cta2}
          </Link>
        </div>
        <a
          href="#chapter-identity"
          className="mt-16 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#858585] transition-colors duration-[180ms] hover:text-[#ff354d]"
        >
          <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-[#292929]">
            <span className="scroll-dot absolute left-0 top-0 block h-2 w-px bg-[#ff354d]" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}

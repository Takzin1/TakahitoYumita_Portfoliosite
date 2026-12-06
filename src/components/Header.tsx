"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";

/**
 * PROJECT CRIMSON navigation.
 * - Fixed dark header; active page marked in crimson (text + 2px underline bar).
 * - Mobile: full-screen menu with mask (clip-path) animation and staggered
 *   items, JA/EN switch, Escape to close, focus moved to the first item on
 *   open and returned to the toggle button on close, body scroll locked.
 */
export default function Header({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const other = locale === "ja" ? "en" : "ja";
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);

  const items: [string, string][] = [
    ["about", d.nav.about],
    ["projects", d.nav.projects],
    ["research", d.nav.research],
    ["publications", d.nav.publications],
    ["achievements", d.nav.achievements],
    ["education", d.nav.education],
    ["philosophy", d.nav.philosophy],
    ["journal", d.nav.journal],
    ["media", d.nav.media],
    ["contact", d.nav.contact],
  ];
  const isActive = (slug: string) =>
    pathname === `/${locale}/${slug}` || pathname.startsWith(`/${locale}/${slug}/`);
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstItemRef.current?.focus(), 140);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      toggle?.focus();
    };
  }, [open, close]);

  const linkCls = (slug: string) =>
    `relative inline-block py-1 transition-colors duration-[180ms] hover:text-[#f5f5f5] ${
      isActive(slug) ? "text-[#ff354d]" : "text-[#b4b4b4]"
    }`;

  // NOTE: no backdrop-filter/transform on the header — such properties create
  // a containing block that would trap the fixed full-screen mobile menu
  // inside the header box. Solid background instead.
  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-[#292929] bg-[#080808]">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link
          href={`/${locale}`}
          aria-current={isHome ? "page" : undefined}
          className="tracking-tight"
        >
          <span className="block font-serif text-base leading-tight text-[#f5f5f5] md:text-lg">Takahito Yumita</span>
          <span className="mt-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#858585]">
            <span aria-hidden="true" className="inline-block h-[2px] w-5 shrink-0 bg-[#c8102e]" />
            Project Autonomia
          </span>
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href={`/${other}`}
            hrefLang={other}
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#b4b4b4] underline-offset-4 transition-colors duration-[180ms] hover:text-[#ff354d]"
            aria-label={other === "ja" ? "日本語で読む" : "Read in English"}
          >
            {other === "ja" ? "日本語" : "EN"}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#f5f5f5] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? (locale === "ja" ? "メニューを閉じる" : "Close menu") : locale === "ja" ? "メニューを開く" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true" className="ml-2 inline-block h-[2px] w-6 translate-y-[-3px] bg-[#c8102e] align-middle" />
          </button>
        </div>
      </div>
      <nav aria-label="Primary" className="mx-auto hidden w-full max-w-6xl px-5 pb-3 md:block">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {items.map(([s, l]) => (
            <li key={s}>
              <Link className={linkCls(s)} href={`/${locale}/${s}`} aria-current={isActive(s) ? "page" : undefined}>
                {l}
                {isActive(s) && (
                  <span aria-hidden="true" className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#c8102e]" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile full-screen menu */}
      <div id="mobile-menu" className="mobile-menu fixed inset-0 top-0 z-[65] bg-[#080808] md:hidden" data-open={open} aria-hidden={!open}>
        <div className="flex items-center justify-between px-5 py-3.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">Project Autonomia</span>
          <button
            type="button"
            className="font-mono text-xs uppercase tracking-[0.14em] text-[#f5f5f5]"
            onClick={close}
            tabIndex={open ? 0 : -1}
          >
            Close ✕
          </button>
        </div>
        <span aria-hidden="true" className="mx-5 block h-px bg-[#c8102e]" />
        <nav aria-label="Mobile">
          <ul className="px-5 py-6">
            {items.map(([s, l], i) => (
              <li key={s} className="menu-item" style={{ "--item-index": i } as CSSProperties}>
                <Link
                  ref={i === 0 ? firstItemRef : undefined}
                  href={`/${locale}/${s}`}
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive(s) ? "page" : undefined}
                  className={`flex items-baseline gap-4 border-b border-[#292929] py-3.5 font-serif text-2xl ${
                    isActive(s) ? "text-[#ff354d]" : "text-[#f5f5f5]"
                  }`}
                  onClick={close}
                >
                  <span className="font-mono text-xs text-[#ff354d]">{String(i + 1).padStart(2, "0")}</span>
                  {l}
                </Link>
              </li>
            ))}
            <li className="menu-item pt-6" style={{ "--item-index": items.length } as CSSProperties}>
              <Link
                href={`/${other}`}
                hrefLang={other}
                tabIndex={open ? 0 : -1}
                className="font-mono text-sm uppercase tracking-[0.14em] text-[#b4b4b4]"
                onClick={close}
              >
                {other === "ja" ? "日本語で読む" : "Read in English"}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

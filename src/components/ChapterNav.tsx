"use client";

import { useEffect, useState } from "react";

/**
 * Home chapter indicator: fixed right-side mono numbers (01–07) on wide
 * screens. The chapter nearest the viewport centre is marked in crimson.
 * Purely supplementary — hidden below xl and from assistive tech duplication
 * concerns it is a plain nav with anchor links. No scrolljacking.
 */
export default function ChapterNav({
  chapters,
  label,
}: {
  chapters: { id: string; num: string; name: string }[];
  label: string;
}) {
  const [active, setActive] = useState(chapters[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chapters]);

  return (
    <nav aria-label={label} className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="space-y-3">
        {chapters.map((c) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              aria-current={active === c.id ? "true" : undefined}
              className={`flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] transition-colors duration-[180ms] ${
                active === c.id ? "text-[#ff354d]" : "text-[#858585] hover:text-[#f5f5f5]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`block h-px transition-all duration-[320ms] ${active === c.id ? "w-8 bg-[#c8102e]" : "w-4 bg-[#292929]"}`}
              />
              {c.num}
              <span className="sr-only">{c.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

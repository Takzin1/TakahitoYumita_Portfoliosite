import Reveal from "@/components/Reveal";
import {
  achievements,
  categoryLabelEn,
  categoryLabelJa,
  type Achievement,
} from "@/data/achievements";
import type { Locale } from "@/lib/i18n";

/**
 * Chronological achievements timeline (PROJECT CRIMSON).
 * A crimson vertical rule grows (scaleY) as the timeline scrolls into view;
 * each entry reveals in stagger with a crimson node. Category labels stay
 * distinct (受賞/採択/ファイナリスト/修了/参加/選考通過). URLs render only
 * when the data actually carries one (currently none do).
 */
function Entry({ a, locale, index }: { a: Achievement; locale: Locale; index: number }) {
  const ja = locale === "ja";
  return (
    <Reveal as="li" delay={Math.min(index, 4) * 70} className="relative py-5 pl-10 md:pl-14">
      <span
        aria-hidden="true"
        className="timeline-node absolute left-[-6px] top-7 block h-[13px] w-[13px] rounded-full border border-[#c8102e] bg-[#080808]"
      >
        <span className="absolute inset-[3.5px] rounded-full bg-[#c8102e]" />
      </span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="min-w-0 max-w-2xl flex-1 font-medium leading-relaxed text-[#f5f5f5] [overflow-wrap:anywhere]">{ja ? a.titleJa : a.titleEn}</h3>
        <span className="inline-flex items-center gap-3">
          {a.project && (
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#858585]">{a.project}</span>
          )}
          <span className="whitespace-nowrap border border-[#292929] bg-[#141414] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#b4b4b4]">
            {ja ? categoryLabelJa[a.category] : categoryLabelEn[a.category]}
          </span>
        </span>
      </div>
      {a.url && (
        <p className="mt-1 text-sm">
          <a href={a.url} className="text-[#ff354d] underline underline-offset-4" rel="noreferrer" target="_blank">
            {ja ? "公式ページ" : "Official page"}
          </a>
        </p>
      )}
    </Reveal>
  );
}

export default function Timeline({ locale }: { locale: Locale }) {
  const years = [...new Set(achievements.map((a) => a.year))].sort((x, y) => y - x);
  return (
    <div>
      {years.map((y) => (
        <section key={y} className="mb-14">
          <div className="mb-2 flex items-baseline gap-4">
            <span aria-hidden="true" className="h-[2px] w-8 shrink-0 self-center bg-[#c8102e]" />
            <h2 className="font-serif text-4xl text-[#f5f5f5]">{y}</h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#858585]">{achievements.filter((a) => a.year === y).length} entries</span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#292929]" />
          </div>
          <div className="relative ml-1 md:ml-2">
            {/* track + growing crimson line */}
            <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-[#292929]" />
            <Reveal
              variant="grow"
              className="absolute bottom-0 left-0 top-0 w-[2px] -translate-x-[0.5px] bg-[#c8102e]"
            >
              <span aria-hidden="true" />
            </Reveal>
            <ul>
              {achievements
                .filter((a) => a.year === y)
                .map((a, i) => (
                  <Entry key={`${a.titleEn}-${i}`} a={a} locale={locale} index={i} />
                ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}

import Reveal from "@/components/Reveal";

/**
 * Refined divider system (PROJECT CRIMSON refinement pass):
 * a full-width hairline opened by a short crimson segment, with a mono
 * index at the right end. Used by SectionTitle / ChapterTitle so every
 * section boundary across the site is the same precise gesture.
 */
export function Divider({ index, className = "" }: { index?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-4 ${className}`}>
      <Reveal variant="line" className="h-[2px] w-14 shrink-0 bg-[#c8102e]">
        <span aria-hidden="true" />
      </Reveal>
      <span className="h-px flex-1 bg-[#292929]" />
      {index && <span className="font-mono text-[11px] tracking-[0.24em] text-[#858585]">{index}</span>}
    </div>
  );
}

/** Section heading: divider + mono label + serif title. */
export function SectionTitle({
  label,
  title,
  number,
}: {
  label: string;
  title: string;
  number?: string;
}) {
  return (
    <div className="mb-12">
      <Divider index={number} className="mb-7" />
      <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#b4b4b4]">
        {number && <span className="mr-3 text-[#ff354d]">{number}</span>}
        {label}
      </p>
      <h2 className="mt-4 font-serif text-3xl leading-snug text-[#f5f5f5] md:text-4xl">{title}</h2>
    </div>
  );
}

/** Chapter heading used by the home scroll-storytelling layout. */
export function ChapterTitle({
  chapter,
  label,
  title,
}: {
  chapter: string;
  label: string;
  title: string;
}) {
  return (
    <div className="mb-12">
      <Divider index={`CH.${chapter}`} className="mb-7" />
      <p className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#b4b4b4]">
        <span aria-hidden="true" className="inline-block h-[12px] w-[6px] shrink-0 translate-y-[1px] bg-[#c8102e]" />
        <span className="text-[#ff354d]">Chapter {chapter}</span>
        <span aria-hidden="true" className="text-[#858585]">—</span>
        {label}
      </p>
      <h2 className="mt-5 font-serif text-3xl leading-snug text-[#f5f5f5] md:text-[2.6rem]">{title}</h2>
    </div>
  );
}

export function StatusBadge({ status, locale }: { status: string; locale: string }) {
  const map: Record<string, [string, string]> = {
    implemented: ["実装済み", "Implemented"],
    prototype: ["研究プロトタイプ", "Prototype"],
    concept: ["構想", "Concept"],
    future: ["将来構想", "Future vision"],
  };
  const v = map[status] || [status, status];
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap border border-[#292929] bg-[#141414] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#b4b4b4]">
      <span
        aria-hidden="true"
        className={`inline-block h-[6px] w-[6px] ${status === "implemented" ? "bg-[#ff354d]" : "bg-[#858585]"}`}
      />
      {locale === "ja" ? v[0] : v[1]}
    </span>
  );
}

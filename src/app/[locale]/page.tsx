import Link from "next/link";
import type { Metadata } from "next";
import { getDict, isLocale, loc, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { achievements, categoryLabelEn, categoryLabelJa } from "@/data/achievements";
import { journal } from "@/data/journal";
import { researchCycleEn, researchCycleJa } from "@/data/profile";
import { ChapterTitle } from "@/components/Section";
import { VisitPhoto } from "@/components/VisitPhoto";
import Hero from "@/components/Hero";
import OpeningCurtain from "@/components/OpeningCurtain";
import Reveal from "@/components/Reveal";
import ChapterNav from "@/components/ChapterNav";
import ResearchCycle from "@/components/ResearchCycle";
import ProjectMotif from "@/components/ProjectMotif";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "ja";
  return pageMeta(l, "", "Takahito Yumita — 弓田隆仁 | PROJECT AUTONOMIA", l === "ja" ? "現場から問いを生み、技術で社会を変え、知識を未来へ残す。" : "Research in the field. Build for humanity.");
}

const CHAPTERS = [
  { id: "chapter-identity", num: "01", name: "Identity" },
  { id: "chapter-philosophy", num: "02", name: "Philosophy" },
  { id: "chapter-projects", num: "03", name: "Projects" },
  { id: "chapter-research", num: "04", name: "Research" },
  { id: "chapter-achievements", num: "05", name: "Achievements" },
  { id: "chapter-journal", num: "06", name: "Journal" },
  { id: "chapter-connect", num: "07", name: "Connect" },
];

const linkCls =
  "inline-block font-mono text-sm uppercase tracking-[0.1em] text-[#ff354d] underline-offset-4 transition-colors duration-[180ms] hover:text-[#f5f5f5] hover:underline";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const d = getDict(l);
  const ja = l === "ja";
  const cycle = ja ? researchCycleJa : researchCycleEn;

  return (
    <div>
      <OpeningCurtain locale={l} />
      <ChapterNav chapters={CHAPTERS} label={ja ? "章ナビゲーション" : "Chapters"} />
      <Hero locale={l} />

      {/* CHAPTER 01 — IDENTITY */}
      <section id="chapter-identity" className="scroll-mt-32 py-16 md:py-24">
        <ChapterTitle chapter="01" label="Identity" title={d.statement.title} />
        <div className="grid items-start gap-10 md:grid-cols-[1fr_320px]">
          <Reveal>
            <p className="max-w-3xl text-lg leading-loose text-[#f5f5f5]">{d.statement.body}</p>
            <p className="mt-6 font-serif text-xl text-[#f5f5f5]">Freedom. Dignity. Equality.</p>
            <p className="mt-4 max-w-3xl text-[#b4b4b4]">
              {loc(l, "弓田隆仁（Takahito Yumita）。福島県会津地方出身。大学院生・個人開発者・起業家として、経営学、生成AI、地域共創、社会課題の解決を目指す事業開発に取り組んでいます。", "Takahito Yumita, from Aizu, Fukushima — graduate student, indie developer and founder working across management, generative AI, regional co-creation and social venture development.")}
            </p>
            <Link href={`/${l}/about`} className={`${linkCls} mt-8`}>
              {d.readMore} →
            </Link>
          </Reveal>
          <VisitPhoto locale={l} />
        </div>
      </section>

      {/* CHAPTER 02 — PHILOSOPHY */}
      <section id="chapter-philosophy" className="scroll-mt-32 bg-[#101010] py-16 md:py-24">
        <ChapterTitle chapter="02" label="Philosophy" title={d.sections.philosophy} />
        <Reveal>
          <p className="max-w-3xl font-serif text-2xl leading-relaxed text-[#f5f5f5] md:text-3xl">
            {loc(l, "権威よりも誠実さを。装飾よりも思想を。自己賛美よりも実践を。", "Integrity over authority. Thought over decoration. Practice over self-praise.")}
          </p>
          <p className="mt-6 max-w-3xl text-[#b4b4b4]">
            {loc(l, "技術や制度は人間の可能性を制限するためではなく、広げるために設計する。研究と事業を通じて、その考え方を社会で実践します。", "Technology and institutions should be designed to expand human possibility, not to limit it. Research and venture-building carry that principle into social implementation.")}
          </p>
          <Link href={`/${l}/philosophy`} className={`${linkCls} mt-8`}>
            {d.readMore} →
          </Link>
        </Reveal>
      </section>

      {/* CHAPTER 03 — PROJECTS */}
      <section id="chapter-projects" className="scroll-mt-32 py-16 md:py-24">
        <ChapterTitle chapter="03" label="Projects" title={d.sections.projects} />
        <div>
          {projects.map((p, i) => (
            <Reveal key={p.slug} as="article" delay={Math.min(i, 3) * 80} className="grid gap-4 border-t border-[#292929] py-9 md:grid-cols-[88px_1fr_auto]">
              <span className="font-mono text-2xl text-[#ff354d]">{p.num}</span>
              <div>
                <h3 className="font-serif text-2xl text-[#f5f5f5] md:text-3xl">
                  <Link href={`/${l}/projects/${p.slug}`} className="transition-colors duration-[180ms] hover:text-[#ff354d]">
                    {ja ? p.nameJa : p.nameEn}
                  </Link>
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#858585]">{p.categories.join(" / ")}</p>
                <p className="mt-3 max-w-3xl text-[#b4b4b4]">{ja ? p.summaryJa : p.summaryEn}</p>
              </div>
              <span className="flex flex-col gap-4 md:items-end">
                <span className="text-sm text-[#b4b4b4] md:max-w-[200px] md:text-right">{ja ? p.statusJa : p.statusEn}</span>
                <ProjectMotif slug={p.slug} className="hidden w-[110px] opacity-80 lg:block" />
              </span>
            </Reveal>
          ))}
        </div>
        <Link href={`/${l}/projects`} className={`${linkCls} mt-4`}>
          {d.viewAll} →
        </Link>
      </section>

      {/* CHAPTER 04 — RESEARCH */}
      <section id="chapter-research" className="scroll-mt-32 bg-[#101010] py-16 md:py-24">
        <ChapterTitle chapter="04" label="Research" title={d.sections.research} />
        <Reveal>
          <div className="hidden md:block">
            <ResearchCycle steps={cycle} />
          </div>
          <ol className="md:hidden">
            {cycle.map((c, i) => (
              <li key={c} className="flex items-baseline gap-4 border-b border-[#292929] py-3">
                <span className="font-mono text-sm text-[#ff354d]">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium text-[#f5f5f5]">{c}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-[#b4b4b4]">
            {loc(l, "地域の課題を出発点とし、政策提言を経て研究成果を社会実装に生かすまでの流れです。", "A cycle: from regional challenges, through policy proposals, back to social implementation.")}
          </p>
          <Link href={`/${l}/research`} className={`${linkCls} mt-6`}>
            {d.readMore} →
          </Link>
        </Reveal>
      </section>

      {/* CHAPTER 05 — ACHIEVEMENTS */}
      <section id="chapter-achievements" className="scroll-mt-32 py-16 md:py-24">
        <ChapterTitle chapter="05" label="Achievements" title={d.sections.achievements} />
        <Reveal>
          <ul className="divide-y divide-[#292929]">
            {achievements.slice(-6).map((a, i) => (
              <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5">
                <span className="min-w-0 text-[#f5f5f5] [overflow-wrap:anywhere]">{ja ? a.titleJa : a.titleEn}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-xs uppercase tracking-[0.08em] text-[#b4b4b4]">
                  <span className="text-[#ff354d]">{ja ? categoryLabelJa[a.category] : categoryLabelEn[a.category]}</span> · {a.year}
                </span>
              </li>
            ))}
          </ul>
          <Link href={`/${l}/achievements`} className={`${linkCls} mt-6`}>
            {d.viewAll} →
          </Link>
        </Reveal>
      </section>

      {/* CHAPTER 06 — JOURNAL */}
      <section id="chapter-journal" className="scroll-mt-32 bg-[#101010] py-16 md:py-24">
        <ChapterTitle chapter="06" label="Journal" title={d.sections.journal} />
        <div className="space-y-10">
          {journal.map((j, i) => (
            <Reveal key={j.slug} as="article" delay={Math.min(i, 3) * 80}>
              <time className="font-mono text-xs tracking-[0.12em] text-[#858585]">{j.date}</time>
              <h3 className="mt-1.5 font-serif text-xl text-[#f5f5f5] md:text-2xl">{ja ? j.titleJa : j.titleEn}</h3>
              <p className="mt-2 max-w-3xl text-[#b4b4b4]">{ja ? j.bodyJa : j.bodyEn}</p>
            </Reveal>
          ))}
        </div>
        <Link href={`/${l}/journal`} className={`${linkCls} mt-8`}>
          {d.viewAll} →
        </Link>
      </section>

      {/* CHAPTER 07 — CONNECT */}
      <section id="chapter-connect" className="scroll-mt-32 py-16 md:py-24">
        <ChapterTitle chapter="07" label="Connect" title={d.sections.contact} />
        <Reveal>
          <p className="max-w-3xl text-lg text-[#f5f5f5]">{d.contactLead}</p>
          <Link
            href={`/${l}/contact`}
            className="mt-8 inline-block bg-[#c8102e] px-7 py-3.5 font-mono text-sm uppercase tracking-[0.1em] text-[#f5f5f5] transition-colors duration-[180ms] hover:bg-[#780b20]"
          >
            {loc(l, "お問い合わせ", "Contact")}
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

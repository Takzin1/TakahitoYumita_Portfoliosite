import Link from "next/link";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import { SectionTitle, StatusBadge } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { projects, getProject } from "@/data/projects";
import ProjectMotif from "@/components/ProjectMotif";
import { achievements } from "@/data/achievements";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = isLocale(locale) ? locale : "ja";
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta(l, `/projects/${slug}`, l === "ja" ? p.nameJa : p.nameEn, l === "ja" ? p.summaryJa : p.summaryEn);
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ja = l === "ja";
  const p = getProject(slug);
  if (!p) notFound();
  const crumbs = breadcrumbJsonLd(l, [
    [ja ? "トップ" : "Home", ""],
    [ja ? "プロジェクト" : "Projects", "/projects"],
    [ja ? p.nameJa : p.nameEn, `/projects/${p.slug}`],
  ]);
  return (
    <div className="py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <div className="flex items-start justify-between gap-6">
        <p className="font-mono text-2xl text-[#ff354d]">{p.num}</p>
        <ProjectMotif slug={p.slug} className="hidden w-[132px] opacity-80 sm:block" />
      </div>
      <div className="mt-3">
        <SectionTitle label={p.categories.join(" / ")} title={ja ? p.nameJa : p.nameEn} />
      </div>
      <Reveal>
        <p className="border-l-2 border-[#c8102e] pl-4 text-sm text-[#b4b4b4]">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">{ja ? "ステータス" : "Status"} — </span>
          <span className="text-[#f5f5f5]">{ja ? p.statusJa : p.statusEn}</span>
        </p>
        <p className="mt-7 max-w-3xl text-lg leading-loose text-[#f5f5f5]">{ja ? p.summaryJa : p.summaryEn}</p>
        {p.noteJa && (
          <p className="mt-7 max-w-3xl border border-[#292929] bg-[#141414] p-5 text-[#b4b4b4]">{ja ? p.noteJa : p.noteEn}</p>
        )}
      </Reveal>

      <h2 className="mb-4 mt-14 font-serif text-2xl text-[#f5f5f5]">
        {ja ? "技術的アプローチと機能の開発状況" : "Technical approach — features, implemented vs. concept"}
      </h2>
      <ul className="divide-y divide-[#292929]">
        {p.features.map((f, i) => (
          <Reveal as="li" key={i} delay={Math.min(i, 4) * 60} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <span className="text-[#f5f5f5]">{ja ? f.labelJa : f.labelEn}</span>
            <StatusBadge status={f.status} locale={l} />
          </Reveal>
        ))}
      </ul>

      <h2 className="mb-4 mt-14 font-serif text-2xl text-[#f5f5f5]">{ja ? "関連する研究" : "Related research"}</h2>
      <p className="max-w-3xl text-[#b4b4b4]">
        {ja
          ? "このプロジェクトは、地域課題の発見から社会実装、学術研究・理論化へとつなげる研究活動の一環です。詳しくは研究ページをご覧ください。"
          : "This project sits within the research cycle — from discovering regional challenges, through social implementation, to academic theorisation. See the Research page."}
      </p>
      <Link href={`/${l}/research`} className="mt-4 inline-block font-mono text-sm uppercase tracking-[0.1em] text-[#ff354d] underline-offset-4 transition-colors duration-[180ms] hover:text-[#f5f5f5] hover:underline">
        {ja ? "研究ページへ" : "To research"} →
      </Link>

      <h2 className="mb-4 mt-14 font-serif text-2xl text-[#f5f5f5]">{ja ? "デモ / GitHub / 公式リンク" : "Demo / GitHub / Official links"}</h2>
      {p.slug === "mimamori" ? (
        <a
          href="https://youtu.be/bm2P2AKOLLU"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#c8102e] px-5 py-3 font-mono text-sm text-[#ff354d] transition-colors hover:bg-[#c8102e] hover:text-[#f5f5f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff354d]"
        >
          YouTube <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="max-w-3xl text-[#b4b4b4]">
          {ja
            ? "現時点で掲載できる公式リンクはありません。"
            : "No verified official links are available. Unverified URLs are not listed."}
        </p>
      )}

      {p.achievementsJa.length > 0 && (
        <>
          <h2 className="mb-4 mt-14 font-serif text-2xl text-[#f5f5f5]">{ja ? "主な実績" : "Selected record"}</h2>
          <ul className="space-y-2">
            {p.achievementsJa.map((a) => (
              <li key={a} className="flex gap-3 text-[#f5f5f5]">
                <span aria-hidden="true" className="mt-[13px] block h-[6px] w-[6px] shrink-0 bg-[#c8102e]" />
                {a}
              </li>
            ))}
            {p.slug === "mimamori" && achievements.filter((a) => a.project === "Mimamori" && a.url).map((a) => (
              <li key={a.titleJa} className="flex gap-3 text-[#f5f5f5]">
                <span aria-hidden="true" className="mt-[13px] block h-[6px] w-[6px] shrink-0 bg-[#c8102e]" />
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="underline decoration-[#c8102e] underline-offset-4 hover:text-[#ff354d]">
                  {ja ? a.titleJa : a.titleEn} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

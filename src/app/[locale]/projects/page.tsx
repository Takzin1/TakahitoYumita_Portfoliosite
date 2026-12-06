import Link from "next/link";
import type { Metadata } from "next";
import { isLocale, loc, type Locale } from "@/lib/i18n";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { notFound } from "next/navigation";
import { SectionTitle } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import ProjectMotif from "@/components/ProjectMotif";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "ja";
  return pageMeta(l, "/projects", l === "ja" ? "プロジェクト" : "Projects", "Projects");
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ja = l === "ja";
  const crumbs = breadcrumbJsonLd(l, [
    [ja ? "トップ" : "Home", ""],
    [ja ? "プロジェクト" : "Projects", "/projects"],
  ]);
  return (
    <div className="py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <SectionTitle label="Projects" title={ja ? "プロジェクト" : "Projects"} />
      <p className="mb-4 max-w-3xl text-[#b4b4b4]">
        {loc(l, "公式プロダクトショーケース。各プロジェクトの問い、技術的アプローチ、開発・検証状況を区別して示します。", "An official product showcase. Each project's question, technical approach, and development / validation status are shown distinctly.")}
      </p>
      <div>
        {projects.map((p, i) => (
          <Reveal key={p.slug} as="article" delay={Math.min(i, 3) * 80} className="border-t border-[#292929] py-10">
            <div className="grid gap-5 md:grid-cols-[96px_1fr_132px] md:gap-8">
              <span className="font-mono text-4xl text-[#ff354d] md:text-5xl">{p.num}</span>
              <div>
                <h2 className="font-serif text-3xl text-[#f5f5f5] md:text-4xl">
                  <Link href={`/${l}/projects/${p.slug}`} className="transition-colors duration-[180ms] hover:text-[#ff354d]">
                    {ja ? p.nameJa : p.nameEn}
                  </Link>
                </h2>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-[#858585]">
                  {p.categories.join(" / ")}
                </p>
                <p className="mt-4 max-w-3xl text-[#b4b4b4]">{ja ? p.summaryJa : p.summaryEn}</p>
                <dl className="mt-5 grid gap-3 text-sm md:grid-cols-2">
                  <div className="border-l-2 border-[#c8102e] pl-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                      {loc(l, "開発状況", "Development status")}
                    </dt>
                    <dd className="mt-1 text-[#f5f5f5]">{ja ? p.statusJa : p.statusEn}</dd>
                  </div>
                  <div className="border-l-2 border-[#292929] pl-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                      {loc(l, "検証状況", "Validation")}
                    </dt>
                    <dd className="mt-1 text-[#f5f5f5]">
                      {p.features.some((f) => f.status === "prototype")
                        ? loc(l, "プロトタイプ検証を含む（詳細ページで区別）", "Includes prototype validation — see detail page")
                        : loc(l, "構想段階（詳細ページで区別）", "Concept stage — see detail page")}
                    </dd>
                  </div>
                </dl>
                <Link
                  href={`/${l}/projects/${p.slug}`}
                  className="mt-6 inline-block font-mono text-sm uppercase tracking-[0.1em] text-[#ff354d] underline-offset-4 transition-colors duration-[180ms] hover:text-[#f5f5f5] hover:underline"
                >
                  {loc(l, "詳しく見る", "View project")} →
                </Link>
              </div>
              <ProjectMotif slug={p.slug} className="hidden w-[132px] pt-2 opacity-80 md:block" />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

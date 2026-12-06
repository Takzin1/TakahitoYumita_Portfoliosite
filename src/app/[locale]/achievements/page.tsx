import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { SectionTitle } from "@/components/Section";
import Timeline from "@/components/Timeline";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "ja";
  return pageMeta(l, "/achievements", l === "ja" ? "受賞・採択・活動実績" : "Achievements", "Achievements timeline");
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ja = l === "ja";
  return (
    <div className="py-14">
      <SectionTitle label="Achievements" title={ja ? "受賞・採択・活動実績" : "Achievements"} />
      <p className="mb-12 max-w-3xl text-sm text-[#b4b4b4]">
        {ja
          ? "受賞・採択・ファイナリスト・修了・参加・選考通過を区別して記載しています。応募のみの大会は含めていません。公式URLは実在を確認できたものだけを掲載します（現在、確認済みのURLはありません）。"
          : "Awards, selections, finalist placements, completions, participation and screening results are listed distinctly. Contests only applied to are excluded. Official URLs are shown only where verified (none are verified at this time)."}
      </p>
      <Timeline locale={l} />
    </div>
  );
}

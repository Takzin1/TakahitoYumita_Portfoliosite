import Link from "next/link";
import type { Metadata } from "next";
import { isLocale, loc, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { SectionTitle } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { methods, profile, researchCycleEn, researchCycleJa } from "@/data/profile";
import { publications } from "@/data/publications";
import ResearchCycle from "@/components/ResearchCycle";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "ja";
  return pageMeta(l, "/research", l === "ja" ? "研究" : "Research", l === "ja" ? "研究領域・研究方法論" : "Research");
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-14 flex items-baseline gap-3 font-serif text-2xl text-[#f5f5f5]">
      <span aria-hidden="true" className="inline-block h-[10px] w-[10px] shrink-0 translate-y-[-2px] bg-[#c8102e]" />
      {children}
    </h2>
  );
}
function Empty({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 border border-[#292929] bg-[#141414] p-5 text-[#b4b4b4]">{children}</p>;
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ja = l === "ja";
  const cycle = ja ? researchCycleJa : researchCycleEn;
  const questions: [string, string][] = [
    ["地域の現場で得た問いを、どのように検証可能な研究課題へとつなげられるか。", "How can questions found in the field be converted into testable research?"],
    ["制度や法令の変更に現場が対応する負担を、技術によってどこまで軽減できるか。", "How far can technology reduce the burden of adapting to regulatory change in the field?"],
    ["一次産業の環境価値をどのように測定・証明すれば、経済的な還元につながるか。", "Through what measurement and proof mechanisms does environmental value in primary industries lead to economic return?"],
    ["事業収益による研究者の経済的自立は、研究の独立性とどう両立するか。", "How can a researcher's economic independence through venture revenue coexist with research independence?"],
  ];
  return (
    <div className="py-14">
      <SectionTitle label="Research" title={ja ? "研究" : "Research"} />
      <div className="max-w-3xl">
        <Reveal>
          <p className="text-lg leading-loose">
            {ja
              ? "地域の課題をもとにプロダクトや事業を開発し、事業収益で個人の経済的自立と継続的な研究活動を支えます。社会実装を通じて得たデータを、研究倫理に従い、適切な研究方法で分析します。その成果を論文にまとめ、国際学会などで発表することを目指します。"
              : "Product and venture development starting from regional challenges, with revenue supporting economic independence and sustained research. Data from social implementation is analysed under appropriate research ethics and methodology, toward papers and international presentation."}
          </p>
        </Reveal>

        <H2>Research Interests</H2>
        <ul className="mt-5 grid gap-x-8 md:grid-cols-2">
          {profile.researchInterests.map((x) => (
            <li key={x} className="border-b border-[#292929] py-2.5 text-[#f5f5f5]">{x}</li>
          ))}
        </ul>

        <H2>Research Questions</H2>
        <ol className="mt-5 space-y-0">
          {questions.map(([qJa, qEn], i) => (
            <Reveal as="li" key={qEn} delay={Math.min(i, 3) * 60} className="flex gap-4 border-b border-[#292929] py-4">
              <span className="font-mono text-sm text-[#ff354d]">Q{String(i + 1).padStart(2, "0")}</span>
              <span>{ja ? qJa : qEn}</span>
            </Reveal>
          ))}
        </ol>

        <H2>{ja ? "研究方法論 — Research Cycle" : "Research Methodology — Research Cycle"}</H2>
        <div className="mt-6 hidden md:block">
          <ResearchCycle steps={cycle} />
        </div>
        <ol className="mt-5 space-y-2 md:hidden">
          {cycle.map((c, i) => (
            <li key={c} className="flex gap-4 border-b border-[#292929] py-3">
              <span className="font-mono text-sm text-[#ff354d]">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[#f5f5f5]">{c}</span>
            </li>
          ))}
        </ol>
        <h3 className="mt-8 font-serif text-xl text-[#f5f5f5]">{ja ? "関心のある研究手法（今後の構想）" : "Methodological Interests (future direction)"}</h3>
        <p className="mt-2 text-sm text-[#b4b4b4]">
          {ja
            ? "以下は関心のある研究手法と今後の構想です。現時点で確立した実践方法ではありません。"
            : "The following are research interests and future methodological directions, not established practice."}
        </p>
        <ul className="mt-3 grid gap-x-8 md:grid-cols-2">
          {methods.map((x) => (
            <li key={x} className="border-b border-[#292929] py-2.5">{x}</li>
          ))}
        </ul>

        <H2>Working Papers</H2>
        <Empty>
          {ja
            ? "現在、研究や論文執筆を進めています。査読前の論文、懸賞論文、執筆中の研究は確定した成果と区別し、公開できる段階になった時点で掲載します。"
            : "Research is currently being written and prepared. Pre-review papers, prize essays and work in progress are kept distinct from confirmed outputs and will be listed here once they can be made public."}
        </Empty>

        <H2>Publications</H2>
        {publications.length === 0 ? (
          <Empty>
            {ja ? "査読論文は現在準備中です。公開済みの査読論文はありません。" : "Peer-reviewed publications are in preparation. There are no published peer-reviewed papers at this time."}{" "}
            <Link href={`/${l}/publications`} className="text-[#ff354d] underline underline-offset-4">
              {ja ? "論文・研究発表ページ" : "Publications page"}
            </Link>
          </Empty>
        ) : null}

        <H2>Conference Presentations</H2>
        <Empty>
          {ja
            ? "現時点で掲載できる確定済みの学会発表はありません。登壇実績はメディアページに掲載しています。"
            : "No conference presentations are confirmed for listing yet. Talks are listed on the Media page."}{" "}
          <Link href={`/${l}/media`} className="text-[#ff354d] underline underline-offset-4">
            {ja ? "メディアページ" : "Media page"}
          </Link>
        </Empty>

        <H2>Research Notes</H2>
        <p className="mt-4 text-[#b4b4b4]">
          {ja
            ? "フィールドノートと活動記録はジャーナルに掲載しています。"
            : "Field notes and activity records are accumulated in the Journal."}{" "}
          <Link href={`/${l}/journal`} className="text-[#ff354d] underline underline-offset-4">
            {ja ? "ジャーナル" : "Journal"}
          </Link>
        </p>

        <H2>Research Collaborations</H2>
        <p className="mt-4 text-[#b4b4b4]">
          {loc(l, "共同研究、自治体・企業との実証、講演・取材のご相談を受け付けています。", "Enquiries about joint research, field trials with municipalities and companies, talks and media are welcome.")}{" "}
          <Link href={`/${l}/contact`} className="text-[#ff354d] underline underline-offset-4">
            {ja ? "お問い合わせ" : "Contact"}
          </Link>
        </p>

        <H2>Academic Independence</H2>
        <p className="mt-4 leading-loose">
          {ja
            ? "研究者の経済的自立と学問的自立を両立させます。研究への献身を、経済的困窮や私生活の犠牲によって証明する必要はありません。一方で、研究倫理、利益相反の管理、研究結果の独立性、個人情報の保護、第三者が検証できることを厳格に重視します。研究者に求められるものは清貧ではなく、誠実さと廉潔さです。"
            : "Economic and academic independence together. Devotion to research need not be proven by poverty or sacrifice of private life. Research ethics, conflict-of-interest management, independence of results, privacy and third-party verifiability are strictly valued. What is required of a researcher is not poverty, but integrity and probity."}
        </p>
      </div>
    </div>
  );
}

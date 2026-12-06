
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta, withBasePath } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/journal", l==="ja"?'活動記録・フィールドノート':'Journal', l==="ja"?'活動記録・フィールドノート':'Journal'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="journal" title={ja?'活動記録・フィールドノート':'Journal'} />
<div className="max-w-3xl space-y-10">
 {[
  ["2026-12-05","信州ベンチャーコンテスト2026 — フィールドノート","Shinshu Venture Contest 2026 — Field note","長野で見守りくんを発表し、ポスターセッション賞を受賞しました。必要な箇所だけを更新する設計について、具体的な反応をいただきました。","Presented Mimamori in Nagano and received the Poster Session Award; concrete responses to the pinpoint-revision design."],
  ["2026-12-03","SSLP DEMO DAY — 仙台","SSLP Demo Day — Sendai","SSLP DEMO DAYで見守りくんを発表しました。法規制への対応と、取り組む問いをさらに明確にすることが今後の課題として挙げられました。","Presented Mimamori at SSLP Demo Day; adapting to regulation and sharpening the question were given as next work."],
  ["2026-12-01","仙台ヒアリング","Sendai hearing","介護・福祉現場における法務対応のための記録管理が、MVPの中心機能になり得ると考えました。","Hearings suggested record management for legal compliance could be the MVP core."],
 ].map(([dt,jt,et,jb,eb])=><article key={dt} className="border-t border-[#292929] pt-6"><time className="text-sm text-[#b4b4b4]">{dt}</time><h2 className="font-serif text-2xl mt-1">{ja?jt:et}</h2><p className="mt-2">{ja?jb:eb}</p></article>)}
 <p className="text-sm"><a className="underline" href={withBasePath("/feed.xml")}>RSS Feed</a></p>
</div></div>; }


import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta, withBasePath } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/journal", l==="ja"?'活動記録・フィールドノート':'Journal', l==="ja"?'活動記録・フィールドノート':'Journal'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="journal" title={ja?'活動記録・フィールドノート':'Journal'} />
<div className="max-w-3xl space-y-10">
 {[
  ["2026-12-05","信州ベンチャーコンテスト2026 — フィールドノート","Shinshu Venture Contest 2026 — Field note","長野でのポスターセッションで見守りくんを発表し、ポスターセッション賞を受賞。ピンポイント更新の設計に具体的な反応を得ました。","Presented Mimamori in Nagano and received the Poster Session Award; concrete responses to the pinpoint-revision design."],
  ["2026-12-03","SSLP DEMO DAY — 仙台","SSLP Demo Day — Sendai","SSLP DEMO DAYで見守りくんを発表。法規制への適応と問いの精度が宿題として示されました。","Presented Mimamori at SSLP Demo Day; adapting to regulation and sharpening the question were given as next work."],
  ["2026-12-01","仙台ヒアリング","Sendai hearing","介護・福祉現場では法務対応のための記録管理がMVPの中核になり得るという見立てを得ました。","Hearings suggested record management for legal compliance could be the MVP core."],
 ].map(([dt,jt,et,jb,eb])=><article key={dt} className="border-t border-[#E5E5E5] pt-6"><time className="text-sm text-[#737373]">{dt}</time><h2 className="font-serif text-2xl mt-1">{ja?jt:et}</h2><p className="mt-2">{ja?jb:eb}</p></article>)}
 <p className="text-sm"><a className="underline" href={withBasePath("/feed.xml")}>RSS Feed</a></p>
</div></div>; }

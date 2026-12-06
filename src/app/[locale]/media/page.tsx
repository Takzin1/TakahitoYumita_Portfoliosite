
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/media", l==="ja"?'登壇・メディア掲載':'Media & Talks', l==="ja"?'登壇・メディア掲載':'Media & Talks'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="media" title={ja?'登壇・メディア掲載':'Media & Talks'} />
<div className="max-w-3xl space-y-8">
 <p className="text-sm text-[#b4b4b4]">{ja?"確認できる登壇のみを掲載しています。架空のメディア掲載は掲載しません。":"Only verifiable talks are listed. No invented media coverage."}</p>
 <ul className="divide-y divide-[#292929]">
  <li className="py-4"><time className="text-sm text-[#b4b4b4]">2026-12-05</time><p className="font-medium">{ja?"信州ベンチャーコンテスト2026 ポスターセッション発表":"Shinshu Venture Contest 2026 poster presentation"}</p></li>
  <li className="py-4"><time className="text-sm text-[#b4b4b4]">2026-12-03</time><p className="font-medium">{ja?"SSLP DEMO DAY 登壇（見守りくん）":"SSLP Demo Day presentation (Mimamori)"}</p></li>
 </ul>
</div></div>; }

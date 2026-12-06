
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/publications", l==="ja"?'論文・研究発表':'Publications', l==="ja"?'論文・研究発表':'Publications'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="publications" title={ja?'論文・研究発表':'Publications'} />
<div className="max-w-3xl">
 <div className="border border-[#292929] bg-[#141414] p-8">
  <h2 className="font-serif text-2xl">{ja?"査読論文は現在準備中です":"Peer-reviewed publications are in preparation"}</h2>
  <p className="mt-3">{ja?"現時点で公開済みの査読論文はありません。未発表の論文、未取得のDOI・ORCID等の識別子は掲載しません。成果が確定した時点で、DOI・BibTeX・ORCID等の情報とともに本ページへ追加します。":"There are no published peer-reviewed papers at this time. Unpublished work and unobtained identifiers (DOI / ORCID) are not listed. Entries will be added here, with DOI, BibTeX and ORCID where available, once confirmed."}</p>
 </div>
 <p className="mt-6 text-sm text-[#b4b4b4]">{ja?"管理基盤：src/data/publications.ts（DOI / BibTeX / ORCID フィールドは任意、捏造禁止）":"Management structure: src/data/publications.ts (DOI / BibTeX / ORCID fields optional; never fabricated)."}</p>
</div></div>; }

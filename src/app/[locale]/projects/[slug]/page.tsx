
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle, StatusBadge } from "@/components/Section"; import { projects, getProject } from "@/data/projects";
export function generateStaticParams(){ return projects.map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string}>}):Promise<Metadata>{ const {locale,slug}=await params; const l=isLocale(locale)?locale:"ja"; const p=getProject(slug); if(!p) return {}; return pageMeta(l,`/projects/${slug}`, l==="ja"?p.nameJa:p.nameEn, l==="ja"?p.summaryJa:p.summaryEn); }
export default async function Page({params}:{params:Promise<{locale:string;slug:string}>}){ const {locale,slug}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja"; const p=getProject(slug); if(!p) notFound();
 return <div className="py-14"><p className="text-[#8B2332] font-serif text-xl">{p.num}</p><SectionTitle label={p.categories.join(" / ")} title={ja?p.nameJa:p.nameEn}/>
 <p className="text-sm border-l-2 border-[#8B2332] pl-4">{ja?"ステータス":"Status"}: {ja?p.statusJa:p.statusEn}</p>
 <p className="max-w-3xl text-lg mt-6">{ja?p.summaryJa:p.summaryEn}</p>
 {p.noteJa && <p className="max-w-3xl mt-6 bg-white border border-[#E5E5E5] p-5">{ja?p.noteJa:p.noteEn}</p>}
 <h2 className="font-serif text-2xl mt-12 mb-4">{ja?"機能・構想（実装状況を区別）":"Features — implemented vs. concept"}</h2>
 <ul className="divide-y divide-[#E5E5E5]">{p.features.map((f,i)=><li key={i} className="py-4 flex justify-between gap-4"><span>{ja?f.labelJa:f.labelEn}</span><StatusBadge status={f.status} locale={l}/></li>)}</ul>
 {p.achievementsJa.length>0 && <><h2 className="font-serif text-2xl mt-12 mb-4">{ja?"主な実績":"Selected record"}</h2><ul className="list-disc pl-6 space-y-2">{p.achievementsJa.map(a=><li key={a}>{a}</li>)}</ul></>}
 </div>; }

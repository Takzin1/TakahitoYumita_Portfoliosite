
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/education", l==="ja"?'学歴・外部講座・資格':'Education & Qualifications', l==="ja"?'学歴・外部講座・資格':'Education & Qualifications'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="education" title={ja?'学歴・外部講座・資格':'Education & Qualifications'} />
<div className="max-w-3xl space-y-10">
 <section><h2 className="font-serif text-2xl mb-4">{ja?"学歴":"Education"}</h2><ul className="space-y-3"><li>2018-04 — 2023-03：{ja?"東北学院大学 文学部英文学科":"Tohoku Gakuin University, English"}</li><li>2024-04 — {ja?"現在：福島大学大学院 修士課程在籍、GPA 3.53、授業料全額免除3期連続":"Present: Fukushima University Graduate School, GPA 3.53, full tuition exemption ×3 terms"}</li></ul><p className="mt-3 text-sm">{ja?"慶應義塾大学SFCの博士課程への進学を希望しています。現時点で合格・在籍しているわけではありません。":"Keio SFC doctoral program is an aspiration, not an acceptance or enrolment."}</p></section>
 <section><h2 className="font-serif text-2xl mb-4">{ja?"外部講座":"External Education"}</h2><ul className="space-y-2"><li>{ja?"東京大学松尾・岩澤研究室 AI経営寄附講座 修了":"Univ. of Tokyo Matsuo–Iwasawa Lab, AI Management Course — completed"}</li><li>{ja?"福島大学大学院ビジネスキャリアプログラム修了":"Fukushima Univ. Graduate Business Career Program — completed"}</li></ul></section>
 <section><h2 className="font-serif text-2xl mb-4">{ja?"資格":"Qualifications"}</h2><ul><li>GX{ja?"検定ベーシック 取得":" Certification Basic — obtained"}</li></ul></section>
</div></div>; }

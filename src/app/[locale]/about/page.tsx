
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section"; import { VisitPhoto } from "@/components/VisitPhoto";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/about", l==="ja"?'プロフィール':'About', l==="ja"?'弓田隆仁のプロフィール・経歴':'About'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="about" title={ja?'プロフィール':'About'} />
<div className="max-w-3xl space-y-8">
 <p>{ja?"弓田隆仁（Takahito Yumita）。福島県会津地方出身。大学院生・個人開発者・起業家。経営学、生成AI、地域共創、社会課題の解決を目指す事業開発に取り組んでいます。":"Takahito Yumita, from Aizu, Fukushima. Graduate student, indie developer and founder. Fields: management, generative AI, regional co-creation and social venture development."}</p>
 <h2 className="font-serif text-2xl">{ja?"学歴":"Education"}</h2>
 <ul className="space-y-3"><li>2018-04 — 2023-03：{ja?"東北学院大学 文学部英文学科 卒業":"Tohoku Gakuin University, Faculty of Letters, Department of English — BA"}</li><li>2024-04 — {ja?"現在：福島大学大学院 地域デザイン科学研究科 経済経営専攻 経営学コース 修士課程在籍":"Present: Fukushima University, Graduate School of Regional Design Science — Master's in progress"}</li></ul>
 <p>GPA: 3.53 ／ {ja?"授業料全額免除：3期連続":"Full tuition exemption: three consecutive terms"}</p>
 <p className="border-l-2 border-[#ff354d] pl-4">{ja?"将来は慶應義塾大学SFCの博士課程への進学を希望しています。現時点で合格・在籍しているわけではありません。":"He hopes to pursue a doctoral program at Keio University SFC in the future. (An aspiration — not an acceptance or enrolment.)"}</p>
 <VisitPhoto locale={l} className="max-w-sm" />
 <h2 className="font-serif text-2xl">{ja?"関心のある研究領域":"Research Interests"}</h2>
 <ul className="grid md:grid-cols-2 gap-2">{["Entrepreneurship","Innovation Management","Generative AI and Decision-Making","Management Accounting","Regulatory Technology","Regional Development","Field Experimentation","Social Implementation","Human-Centered Design","Climate Finance","Digital Public Infrastructure"].map(x=><li key={x} className="border-b border-[#292929] py-2">{x}</li>)}</ul>
</div></div>; }


import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/philosophy", l==="ja"?'研究哲学・事業哲学':'Philosophy', l==="ja"?'正しさと人間らしさの追求':'Philosophy'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="philosophy" title={ja?'研究哲学・事業哲学':'Philosophy'} />
<div className="max-w-3xl space-y-8 text-lg">
 <p className="font-serif text-3xl">{ja?"正しさと人間らしさの追求":"In pursuit of what is right — and what is human"}</p>
 <p className="font-serif text-2xl">Freedom. Dignity. Equality.</p>
 <p>{ja?"人間の自由、尊厳、対等性を大切にしています。技術や制度、組織を維持するために人間の可能性を制限するのではなく、その可能性を広げるために技術と経済の仕組みを設計します。":"Valuing human freedom, dignity and equality, I design technology and economic systems to expand human possibility — not to limit it in service of institutions."}</p>
 <p>{ja?"このサイトは、自分の優秀さを証明するためのものではありません。研究者として何を明らかにしたいのか。起業家として誰に価値を届けたいのか。人間としてどのような社会を未来に残したいのか。その問いへの答えを、研究や事業、これまでの実績、自分自身の人柄を通じて伝えます。":"This site is not to prove excellence. It conveys — through research, ventures, record and character — what I want to clarify as a researcher, whom I want to serve as a founder, and what society I want to leave to the future as a human being."}</p>
 <p className="font-serif">{ja?"権威よりも誠実さを。装飾よりも思想を。自己賛美よりも実践を。":"Integrity over authority. Thought over decoration. Practice over self-praise."}</p>
</div></div>; }

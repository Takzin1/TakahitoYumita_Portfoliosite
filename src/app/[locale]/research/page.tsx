
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/research", l==="ja"?'研究':'Research', l==="ja"?'研究領域・研究方法論':'Research'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="research" title={ja?'研究':'Research'} />
<div className="max-w-3xl space-y-10">
 <p>{ja?"地域課題を起点としたプロダクト開発・事業開発を行い、事業収益によって個人の経済的自立と持続的な研究活動を支えます。社会実装を通じて取得したデータを、適切な研究倫理と方法論に基づいて分析し、論文化と国際学会等での発信を目指します。":"Product and venture development starting from regional challenges, with revenue supporting economic independence and sustained research. Data from social implementation is analysed under appropriate research ethics and methodology, toward papers and international presentation."}</p>
 <h2 className="font-serif text-2xl">Research Cycle</h2>
 <ol className="space-y-2">{(ja?["地域課題の発見","プロダクト・事業開発","社会実装","事業収益・実証データの獲得","学術研究・理論化","査読論文・国際発表","政策提言","社会実装への還元"]:["Discover regional challenges","Product & venture development","Social implementation","Revenue & empirical data","Academic research & theorisation","Peer-reviewed papers & international presentation","Policy proposals","Return to social implementation"]).map((c,i)=><li key={c} className="flex gap-4 border-b border-[#E5E5E5] py-3"><span className="text-[#8B2332] font-serif">{String(i+1).padStart(2,"0")}</span>{c}</li>)}</ol>
 <h2 className="font-serif text-2xl">{ja?"方法論的関心（今後の構想）":"Methodological Interests (future direction)"}</h2>
 <p className="text-sm text-[#737373]">{ja?"以下は研究上の関心および今後の方法論的構想として記載するもので、確立済みの実践ではありません。":"The following are research interests and future methodological directions, not established practice."}</p>
 <ul className="grid md:grid-cols-2 gap-2">{["Engaged Scholarship","Design Science Research","Action Research","Field Experiments","Evidence-Based Policy","Longitudinal Research"].map(x=><li key={x} className="border-b border-[#E5E5E5] py-2">{x}</li>)}</ul>
 <h2 className="font-serif text-2xl">Academic Independence</h2>
 <p>{ja?"研究者の経済的自立と学問的自立を両立させます。研究への献身を、経済的困窮や私生活の犠牲によって証明する必要はありません。一方で、研究倫理、利益相反管理、研究結果の独立性、個人情報保護、第三者による検証可能性を厳格に重視します。研究者に求められるものは清貧ではなく、誠実さと廉潔さです。":"Economic and academic independence together. Devotion to research need not be proven by poverty or sacrifice of private life. Research ethics, conflict-of-interest management, independence of results, privacy and third-party verifiability are strictly valued. What is required of a researcher is not poverty, but integrity and probity."}</p>
</div></div>; }


import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";
export default function Header({locale}:{locale:Locale}){
 const d=getDict(locale); const other=locale==="ja"?"en":"ja";
 const items:[string,string][]=[[ "about",d.nav.about],["projects",d.nav.projects],["research",d.nav.research],["publications",d.nav.publications],["achievements",d.nav.achievements],["education",d.nav.education],["philosophy",d.nav.philosophy],["journal",d.nav.journal],["media",d.nav.media],["contact",d.nav.contact]];
 return <header className="border-b border-[#E5E5E5] bg-[#FAFAF7]">
  <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between gap-4">
   <Link href={`/${locale}`} className="font-serif text-lg tracking-tight focus:outline-2 focus:outline-[#8B2332]">Takahito Yumita <span className="text-[#737373] text-sm">/ PROJECT AUTONOMIA</span></Link>
   <Link href={`/${other}`} hrefLang={other} className="text-sm underline underline-offset-4" aria-label={other==="ja"?"日本語で読む":"Read in English"}>{other==="ja"?"日本語":"EN"}</Link>
  </div>
  <nav aria-label="Primary" className="mx-auto max-w-6xl px-5 pb-3 overflow-x-auto"><ul className="flex gap-5 text-sm whitespace-nowrap">{items.map(([s,l])=><li key={s}><Link className="hover:text-[#8B2332] focus:outline-2 focus:outline-[#8B2332]" href={`/${locale}/${s}`}>{l}</Link></li>)}</ul></nav>
 </header>;
}

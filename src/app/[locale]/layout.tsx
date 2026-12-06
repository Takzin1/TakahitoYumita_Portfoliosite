
import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP, Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header"; import Footer from "@/components/Footer";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { personJsonLd, profilePageJsonLd, siteUrl } from "@/lib/seo";
import { notFound } from "next/navigation";
const notoSans = Noto_Sans_JP({subsets:["latin"], variable:"--font-noto-sans", weight:["400","500","700"]});
const notoSerif = Noto_Serif_JP({subsets:["latin"], variable:"--font-noto-serif", weight:["400","600","700"]});
const inter = Inter({subsets:["latin"], variable:"--font-inter"});
const playfair = Playfair_Display({subsets:["latin"], variable:"--font-playfair"});
export function generateStaticParams(){ return locales.map(l=>({locale:l})); }
export const metadata: Metadata = { metadataBase:new URL(siteUrl), title:{default:"Takahito Yumita — 弓田隆仁", template:"%s | Takahito Yumita"}, description:"Research in the field. Build for humanity. — 弓田隆仁（Takahito Yumita）公式ポートフォリオ" };
export default async function LocaleLayout({children, params}:{children:React.ReactNode; params:Promise<{locale:string}>}){
 const {locale}=await params; if(!isLocale(locale)) notFound(); const loc=locale as Locale;
 return <html lang={loc} className={`${notoSans.variable} ${notoSerif.variable} ${inter.variable} ${playfair.variable}`}><body>
  <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3">{loc==="ja"?"本文へスキップ":"Skip to content"}</a>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(personJsonLd())}} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profilePageJsonLd(loc))}} />
  <Header locale={loc}/><main id="main" className="mx-auto max-w-6xl px-5 w-full flex-1">{children}</main><Footer locale={loc}/></body></html>;
}

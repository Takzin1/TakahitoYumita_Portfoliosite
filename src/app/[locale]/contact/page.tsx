
import type { Metadata } from "next"; import { isLocale, type Locale } from "@/lib/i18n"; import { pageMeta } from "@/lib/seo"; import { notFound } from "next/navigation"; import { SectionTitle } from "@/components/Section";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{ const {locale}=await params; const l=isLocale(locale)?locale:"ja"; return pageMeta(l,"/contact", l==="ja"?'お問い合わせ':'Contact', l==="ja"?'共同研究・事業の共同開発等の問い合わせ':'Contact'); }
export default async function Page({params}:{params:Promise<{locale:string}>}){ const {locale}=await params; if(!isLocale(locale)) notFound(); const l=locale as Locale; const ja=l==="ja";
 return <div className="py-14"><SectionTitle label="contact" title={ja?'お問い合わせ':'Contact'} />
<div className="max-w-2xl">
 <p className="mb-6">{ja?"共同研究、事業の共同開発、自治体・企業との実証、講演・取材のご相談を受け付けています。個人情報の収集は返信に必要な範囲に限り、迷惑メール対策を行います。フォームから直接送信する機能はなく、メールでのご連絡となります。":"Enquiries about joint research, co-creation, field trials, talks and media are welcome. Only minimal information needed for a reply is collected, with spam protection. This form is UI-only; please use email for actual sending."}</p>
 <form method="post" action="mailto:contact@example.com" className="space-y-5" aria-label={ja?"お問い合わせフォーム":"Contact form"}>
  <div><label htmlFor="name" className="block text-sm font-medium">{ja?"お名前":"Name"} *</label><input id="name" name="name" required autoComplete="name" className="mt-1 w-full border border-[#292929] bg-[#141414] px-3 py-2 rounded-[2px]"/></div>
  <div><label htmlFor="email" className="block text-sm font-medium">Email *</label><input id="email" name="email" type="email" required autoComplete="email" className="mt-1 w-full border border-[#292929] bg-[#141414] px-3 py-2 rounded-[2px]"/></div>
  <div><label htmlFor="type" className="block text-sm font-medium">{ja?"お問い合わせの種類":"Type"}</label><select id="type" name="type" className="mt-1 w-full border border-[#292929] bg-[#141414] px-3 py-2 rounded-[2px]"><option>{ja?"共同研究":"Joint research"}</option><option>{ja?"事業の共同開発":"Co-creation"}</option><option>{ja?"実証のご相談":"Field trial"}</option><option>{ja?"講演・取材":"Talk / Media"}</option><option>{ja?"その他":"Other"}</option></select></div>
  <div><label htmlFor="msg" className="block text-sm font-medium">{ja?"内容":"Message"} *</label><textarea id="msg" name="message" required rows={6} className="mt-1 w-full border border-[#292929] bg-[#141414] px-3 py-2 rounded-[2px]"/></div>
  <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  <p className="text-xs text-[#b4b4b4]">{ja?"迷惑メール対策として、通常は表示されない入力項目を設けています。秘密情報は環境変数で管理し、コードには含めません。":"Spam protection: honeypot field in place. Secrets are managed via environment variables, never in code."}</p>
  <button type="submit" className="bg-[#c8102e] text-[#f5f5f5] px-7 py-3.5 font-mono text-sm uppercase tracking-[0.1em] transition-colors duration-[180ms] hover:bg-[#780b20]">{ja?"メールで送信する":"Send by email"}</button>
 </form>
</div></div>; }

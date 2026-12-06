
import type { Metadata } from "next";
import type { Locale } from "./i18n";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://takahitoyumita.example.com";
export const siteName = "Takahito Yumita — PROJECT AUTONOMIA";
export function pageMeta(locale:Locale, path:string, title:string, description:string): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  return {
    title, description,
    alternates:{ canonical:url, languages:{ ja:`${siteUrl}/ja${path}`, en:`${siteUrl}/en${path}`, "x-default":`${siteUrl}/ja${path}` } },
    openGraph:{ title, description, url, siteName, locale: locale==="ja"?"ja_JP":"en_US", type:"website" },
    twitter:{ card:"summary_large_image", title, description },
  };
}
export function personJsonLd(){
  return {"@context":"https://schema.org","@type":"Person",name:"Takahito Yumita",alternateName:"弓田隆仁",jobTitle:"Researcher / Founder / Product Developer",affiliation:{"@type":"CollegeOrUniversity",name:"Fukushima University"},knowsAbout:["Entrepreneurship","Innovation Management","Generative AI","Regulatory Technology","Regional Development"]};
}
export function profilePageJsonLd(locale:string){
  return {"@context":"https://schema.org","@type":"ProfilePage",inLanguage:locale,mainEntity:{"@type":"Person",name:"Takahito Yumita",alternateName:"弓田隆仁"}};
}

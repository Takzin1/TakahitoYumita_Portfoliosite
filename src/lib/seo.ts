import type { Metadata } from "next";
import type { Locale } from "./i18n";

// The site URL may itself contain a path (e.g. a GitHub Pages project site:
// https://takzin1.github.io/TakahitoYumita_Portfoliosite). Normalize away any
// trailing slash so `${siteUrl}/${locale}...` always joins cleanly.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://takahitoyumita.example.com"
).replace(/\/+$/, "");

// Deployment base path (mirrors NEXT_PUBLIC_BASE_PATH in next.config.ts).
// Next's <Link> and next/image apply basePath automatically; use withBasePath
// only for hand-written absolute hrefs/srcs that bypass Next's routing.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

export const siteName = "Takahito Yumita — PROJECT AUTONOMIA";
export function pageMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  return {
    title, description,
    alternates: { canonical: url, languages: { ja: `${siteUrl}/ja${path}`, en: `${siteUrl}/en${path}`, "x-default": `${siteUrl}/ja${path}` } },
    openGraph: { title, description, url, siteName, locale: locale === "ja" ? "ja_JP" : "en_US", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
export function personJsonLd() {
  return { "@context": "https://schema.org", "@type": "Person", name: "Takahito Yumita", alternateName: "弓田隆仁", jobTitle: "Researcher / Founder / Product Developer", affiliation: { "@type": "CollegeOrUniversity", name: "Fukushima University" }, knowsAbout: ["Entrepreneurship", "Innovation Management", "Generative AI", "Regulatory Technology", "Regional Development"] };
}
export function profilePageJsonLd(locale: string) {
  return { "@context": "https://schema.org", "@type": "ProfilePage", inLanguage: locale, mainEntity: { "@type": "Person", name: "Takahito Yumita", alternateName: "弓田隆仁" } };
}
export function websiteJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: `${siteUrl}/${locale}`,
    inLanguage: locale,
    author: { "@type": "Person", name: "Takahito Yumita", alternateName: "弓田隆仁" },
  };
}
/** BreadcrumbList for a page, from [name, path] pairs (path relative to locale root, "" = home). */
export function breadcrumbJsonLd(locale: Locale, items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}/${locale}${path}`,
    })),
  };
}

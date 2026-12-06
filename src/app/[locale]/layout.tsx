import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Noto_Serif_JP, Inter, Playfair_Display, IBM_Plex_Mono } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { personJsonLd, profilePageJsonLd, websiteJsonLd, siteUrl } from "@/lib/seo";
import { notFound } from "next/navigation";

const notoSans = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-noto-sans", weight: ["400", "500", "700"] });
const notoSerif = Noto_Serif_JP({ subsets: ["latin"], variable: "--font-noto-serif", weight: ["400", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });

export function generateStaticParams() {
  return locales.map((l) => ({ locale: l }));
}
export const viewport: Viewport = { themeColor: "#080808" };
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Takahito Yumita — 弓田隆仁", template: "%s | Takahito Yumita" },
  description: "Research in the field. Build for humanity. — 弓田隆仁（Takahito Yumita）公式ポートフォリオ",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const loc = locale as Locale;
  return (
    <html
      lang={loc}
      className={`${notoSans.variable} ${notoSerif.variable} ${inter.variable} ${playfair.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        {/* Mark JS availability before first paint so reveal animations can
            pre-hide content; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-[#c8102e] focus:px-4 focus:py-2 focus:text-[#f5f5f5]"
        >
          {loc === "ja" ? "本文へスキップ" : "Skip to content"}
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd(loc)) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd(loc)) }} />
        <ScrollProgress />
        <Header locale={loc} />
        {/* Header is fixed; its height is ~112px desktop / ~57px mobile. */}
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 pt-[76px] md:pt-[128px]">
          {children}
        </main>
        <Footer locale={loc} />
      </body>
    </html>
  );
}

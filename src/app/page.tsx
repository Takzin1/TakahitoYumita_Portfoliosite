import type { Metadata } from "next";
import { withBasePath } from "@/lib/seo";

// Static root page (replaces the former proxy/middleware redirect, which is
// incompatible with `output: "export"`). Redirects to the default locale /ja
// via meta refresh, with a plain bilingual link as fallback.
export const metadata: Metadata = {
  title: "Takahito Yumita — PROJECT AUTONOMIA",
  description: "Research in the field. Build for humanity. — 弓田隆仁（Takahito Yumita）公式ポートフォリオ",
};

export default function RootPage() {
  const target = withBasePath("/ja");
  return (
    <html lang="ja">
      <head>
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
      </head>
      <body
        style={{
          fontFamily: "sans-serif",
          background: "#FAFAF7",
          color: "#171717",
          margin: 0,
          padding: "4rem 1.25rem",
        }}
      >
        <main style={{ maxWidth: "42rem", margin: "0 auto" }}>
          <p style={{ color: "#8B2332", letterSpacing: "0.08em", fontSize: "0.875rem" }}>
            PROJECT AUTONOMIA
          </p>
          <h1 style={{ fontWeight: 600 }}>Takahito Yumita — 弓田隆仁</h1>
          <p>
            日本語ページへ移動します。自動で切り替わらない場合は{" "}
            <a href={target} style={{ color: "#8B2332", textDecoration: "underline" }}>
              日本語版トップページ
            </a>{" "}
            を開いてください。
          </p>
          <p lang="en">
            Redirecting to the Japanese top page. If you are not redirected, open the{" "}
            <a href={target} style={{ color: "#8B2332", textDecoration: "underline" }}>
              Japanese top page
            </a>
            , or visit the{" "}
            <a href={withBasePath("/en")} style={{ color: "#8B2332", textDecoration: "underline" }}>
              English version
            </a>
            .
          </p>
        </main>
      </body>
    </html>
  );
}

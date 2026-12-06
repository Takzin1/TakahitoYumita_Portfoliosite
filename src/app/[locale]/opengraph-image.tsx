import { ImageResponse } from "next/og";
import { locales } from "@/lib/i18n";
export const dynamic = "force-static";
export function generateStaticParams() { return locales.map((l) => ({ locale: l })); }
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#080808", color: "#F5F5F5", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#B4B4B4" }}>
          <span>PROJECT&nbsp;</span>
          <span style={{ color: "#FF354D" }}>AUTONOMIA</span>
        </div>
        <div style={{ width: 96, height: 4, background: "#C8102E", marginTop: 28 }} />
        <div style={{ fontSize: 60, marginTop: 32, lineHeight: 1.15 }}>Research in the field.</div>
        <div style={{ display: "flex", fontSize: 60, lineHeight: 1.15 }}>
          <span>Build for&nbsp;</span>
          <span style={{ color: "#FF354D" }}>humanity</span>
          <span>.</span>
        </div>
        <div style={{ fontSize: 28, marginTop: 28, color: "#B4B4B4" }}>Takahito Yumita — 弓田隆仁</div>
      </div>
    ),
    size
  );
}

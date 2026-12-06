
import { journal } from "@/data/journal"; import { siteUrl } from "@/lib/seo";
export const dynamic = "force-static";
export async function GET(){ const items=journal.map(j=>`<item><title>${j.titleEn}</title><link>${siteUrl}/ja/journal</link><pubDate>${new Date(j.date).toUTCString()}</pubDate><description>${j.bodyEn}</description></item>`).join(""); const xml=`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Takahito Yumita — Journal</title><link>${siteUrl}/ja/journal</link><description>Field notes</description>${items}</channel></rss>`; return new Response(xml,{headers:{"Content-Type":"application/rss+xml"}}); }

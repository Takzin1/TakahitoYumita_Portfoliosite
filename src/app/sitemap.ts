
import type { MetadataRoute } from "next"; import { projects } from "@/data/projects"; import { siteUrl } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const paths=["","/about","/projects","/research","/publications","/achievements","/education","/philosophy","/journal","/media","/contact", ...projects.map(p=>`/projects/${p.slug}`)]; return paths.flatMap(p=>["ja","en"].map(l=>({url:`${siteUrl}/${l}${p}`, alternates:{languages:{ja:`${siteUrl}/ja${p}`,en:`${siteUrl}/en${p}`}}}))); }

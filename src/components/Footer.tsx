
import type { Locale } from "@/lib/i18n"; import { getDict } from "@/lib/i18n";
export default function Footer({locale}:{locale:Locale}){ const d=getDict(locale); return <footer className="border-t border-[#E5E5E5] mt-24"><div className="mx-auto max-w-6xl px-5 py-10 text-sm text-[#737373]"><p className="font-serif text-[#171717] text-base">Takahito Yumita — 弓田隆仁</p><p className="mt-2">{d.footer}</p><p className="mt-4">Freedom. Dignity. Equality.</p><p className="mt-2">© {2026} Takahito Yumita</p></div></footer>; }

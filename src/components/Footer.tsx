import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <footer className="mt-24 border-t border-[#292929] bg-[#101010]">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 text-sm text-[#b4b4b4]">
        <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#f5f5f5]">
          Project <span className="text-[#ff354d]">Autonomia</span>
        </p>
        <span aria-hidden="true" className="mb-8 mt-5 block h-[2px] w-16 bg-[#c8102e]" />
        <p className="font-serif text-base text-[#f5f5f5]">Takahito Yumita — 弓田隆仁</p>
        <p className="mt-2">{d.footer}</p>
        <p className="mt-4 font-serif text-[#f5f5f5]">Freedom. Dignity. Equality.</p>
        <p className="mt-2 font-mono text-xs text-[#858585]">© {2026} Takahito Yumita — PROJECT AUTONOMIA</p>
      </div>
    </footer>
  );
}

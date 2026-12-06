import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";
import { withBasePath } from "@/lib/seo";

/**
 * Photo of Takahito Yumita visiting Keio University Shonan Fujisawa Campus.
 * Keio SFC is his aspirational doctoral destination — he is NOT enrolled there,
 * so this image must always be shown with its aspiration caption.
 */
export function VisitPhoto({ locale, className = "" }: { locale: Locale; className?: string }) {
  const d = getDict(locale);
  return (
    <figure className={className}>
      <Image
        src={withBasePath("/images/takahito-keio-sfc-visit.jpg")}
        alt={d.statement.photoAlt}
        width={1170}
        height={1560}
        className="w-full h-auto rounded-[2px] border border-[#E5E5E5]"
        sizes="(max-width: 768px) 100vw, 40vw"
      />
      <figcaption className="mt-3 text-sm text-[#737373] border-l-2 border-[#8B2332] pl-3">
        {d.statement.photoCaption}
      </figcaption>
    </figure>
  );
}

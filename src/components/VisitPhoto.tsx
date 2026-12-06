import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/i18n";
import { withBasePath } from "@/lib/seo";
import PhotoMosaic from "@/components/PhotoMosaic";

/**
 * Photo of Takahito Yumita visiting Keio University Shonan Fujisawa Campus.
 * Keio SFC is his aspirational doctoral destination — he is NOT enrolled there,
 * so this image must always be shown with its aspiration caption.
 */
export function VisitPhoto({ locale, className = "" }: { locale: Locale; className?: string }) {
  const d = getDict(locale);
  return (
    <figure className={className}>
      <PhotoMosaic>
        <Image
          src={withBasePath("/images/takahito-keio-sfc-visit.jpg")}
          alt={d.statement.photoAlt}
          width={1170}
          height={1560}
          className="h-auto w-full rounded-[2px] border border-[#292929]"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </PhotoMosaic>
      <figcaption className="mt-3 border-l-2 border-[#c8102e] pl-3 text-sm text-[#b4b4b4]">
        {d.statement.photoCaption}
      </figcaption>
    </figure>
  );
}

import Image from "next/image";
import { SenteMark } from "@/components/brand";
import type { Consultant, Industry } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

export function ConsultantCard({
  lang,
  c,
  industry,
}: {
  lang: Locale;
  c: Consultant;
  industry?: Industry;
}) {
  return (
    <article className="flex flex-col bg-white">
      <div className="relative aspect-[4/3] bg-[#dce7e0]">
        {c.photo ? (
          <Image src={c.photo} alt={c.name[lang]} fill sizes="(min-width: 1024px) 280px, 100vw" className="object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center" aria-hidden>
            <SenteMark className="h-12 w-auto opacity-60" />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 p-5">
        {industry ? <span className="text-[12px] font-bold text-green-deep">{industry.name[lang]}</span> : null}
        <h3 className="text-[19px] font-bold">{c.name[lang]}</h3>
        <p className="text-[13px] text-muted">{c.title[lang]}</p>
        <p className="text-[13px] leading-[1.8] text-muted">{c.bio[lang]}</p>
      </div>
    </article>
  );
}

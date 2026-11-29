import Link from "next/link";
import { ConsultantCard } from "@/components/consultants/consultant-card";
import { SectionTitle } from "@/components/site/section-title";
import type { Consultant, Industry } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

/** 首页顾问团队：已发布顾问少于 3 人时整块不渲染。 */
export function ConsultantGrid({
  lang,
  dict,
  consultants,
  industries,
}: {
  lang: Locale;
  dict: Dictionary;
  consultants: Consultant[];
  industries: Industry[];
}) {
  if (consultants.length < 3) return null;
  const t = dict.home.consultants;
  return (
    <section className="bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle
          eyebrow={t.eyebrow}
          title={t.title}
          action={
            <Link href={localizedPath(lang, "/consultants")} className="font-bold">
              {t.all} →
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {consultants.slice(0, 4).map((c) => (
            <ConsultantCard key={c.id} lang={lang} c={c} industry={industries.find((i) => i.key === c.industry)} />
          ))}
        </div>
      </div>
    </section>
  );
}

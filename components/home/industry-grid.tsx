import Link from "next/link";
import { IndustryIcon } from "@/components/industry-icon";
import { SectionTitle } from "@/components/site/section-title";
import type { IndustryStat } from "@/lib/content/query";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { fmt } from "@/lib/i18n/format";
import { localizedPath } from "@/lib/i18n/paths";

export function IndustryGrid({
  lang,
  dict,
  stats,
  showTitle = true,
}: {
  lang: Locale;
  dict: Dictionary;
  stats: IndustryStat[];
  showTitle?: boolean;
}) {
  const t = dict.home.industries;
  const grid = (
    <ul className="grid grid-cols-2 border-l border-t border-line-strong bg-white lg:grid-cols-4">
      {stats.map(({ industry, jobs, consultants }) => {
        const counts = [
          jobs > 0 ? fmt(t.jobs, { n: jobs }) : null,
          consultants > 0 ? fmt(t.consultants, { n: consultants }) : null,
        ].filter(Boolean);
        return (
          <li key={industry.key} className="border-b border-r border-line-strong">
            <Link
              href={localizedPath(lang, `/jobs?industry=${industry.key}`)}
              className="flex h-full flex-col gap-2.5 p-5 hover:bg-paper sm:gap-3 sm:p-7"
            >
              <IndustryIcon name={industry.icon} className="text-green-deep" />
              <b className="text-[17px] sm:text-[19px]">{industry.name[lang]}</b>
              <span className="text-[13px] text-muted">{industry.roles[lang]}</span>
              <span className="text-[13px] font-bold text-green-deep">
                {counts.length ? counts.join(" · ") : t.noCount}
              </span>
            </Link>
          </li>
        );
      })}
      <li className="border-b border-r border-line-strong">
        <Link
          href={localizedPath(lang, "/contact")}
          className="on-dark flex h-full min-h-[160px] flex-col justify-between gap-3 bg-forest p-5 text-white sm:p-7"
        >
          <b className="text-[19px]">{t.unsureTitle}</b>
          <span className="text-[14px] font-bold text-green">{t.unsureCta} →</span>
        </Link>
      </li>
    </ul>
  );
  if (!showTitle) return grid;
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
        {grid}
      </div>
    </section>
  );
}

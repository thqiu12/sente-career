import Link from "next/link";
import { CheckerWave, Stone } from "@/components/brand";
import { JobSearchForm } from "@/components/jobs/job-search-form";
import type { JobType } from "@/lib/content/load";
import type { Industry, Job, L10n } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function HeroSearch({
  lang,
  dict,
  industries,
  jobTypes,
  locations,
  featured,
}: {
  lang: Locale;
  dict: Dictionary;
  industries: Industry[];
  jobTypes: JobType[];
  locations: L10n[];
  featured: Job | null;
}) {
  const h = dict.home.hero;
  return (
    <section className="on-dark bg-forest text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-stretch gap-x-12 px-5 sm:px-6">
        <div className="rise flex min-w-0 flex-[1_1_560px] flex-col gap-7 py-16 sm:py-24">
          <span className="eyebrow flex items-center gap-3 text-green">
            <span aria-hidden className="h-0.5 w-8 bg-green" />
            {h.eyebrow}
          </span>
          <h1 className="font-serif-cjk text-[36px] font-black leading-[1.3] sm:text-[54px]">
            {h.title1}
            <br />
            {h.title2}
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[1.9] text-on-forest">{h.sub}</p>
          <JobSearchForm
            lang={lang}
            dict={dict}
            industries={industries}
            jobTypes={jobTypes}
            locations={locations}
          />
          <p className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-on-forest">
            <span>{h.hot}</span>
            {h.hotTags.map((t) => (
              <Link key={t} href={localizedPath(lang, "/jobs")} className="text-white underline-offset-4 hover:underline">
                {t}
              </Link>
            ))}
          </p>
        </div>
        <div
          aria-hidden={featured ? undefined : true}
          className="relative hidden min-h-[440px] flex-[1_1_360px] overflow-hidden bg-forest-2 md:block"
        >
          <CheckerWave className="absolute -right-10 top-6 h-[110%] w-auto opacity-90" />
          <Stone className="absolute bottom-16 left-14 h-14 w-14" />
          <Stone variant="white" className="absolute bottom-36 left-36 h-10 w-10 opacity-90" />
          {featured ? (
            <Link
              href={localizedPath(lang, `/jobs/${featured.id}`)}
              className="absolute bottom-6 right-6 flex w-[280px] max-w-[calc(100%-48px)] flex-col gap-1.5 bg-white p-4 text-ink"
            >
              <span className="flex items-start justify-between gap-2">
                <b className="text-[15px]">{featured.title[lang]}</b>
                <span className="shrink-0 bg-green px-1.5 py-0.5 text-[11px] font-bold">{h.recommended}</span>
              </span>
              <span className="text-[12px] text-muted">
                {featured.company[lang]} · {featured.location[lang]}
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Job } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function JobCard({ lang, dict, job }: { lang: Locale; dict: Dictionary; job: Job }) {
  return (
    <Link
      href={localizedPath(lang, `/jobs/${job.id}`)}
      className="flex flex-col gap-3 border border-line bg-white p-6 hover:border-ink"
    >
      <span className="flex items-start justify-between gap-3">
        <b className="text-[18px] leading-[1.5]">{job.title[lang]}</b>
        {job.recommended ? (
          <span className="shrink-0 bg-green px-2 py-0.5 text-[12px] font-bold text-forest">
            {dict.home.hero.recommended}
          </span>
        ) : null}
      </span>
      <span className="text-[14px] text-muted">
        {job.company[lang]} · {job.location[lang]}
        {job.salaryNote ? ` · ${job.salaryNote[lang]}` : ""}
      </span>
      <span className="flex flex-wrap gap-1.5 text-[12px]">
        {job.visaSupport ? (
          <span className="bg-green-soft px-2 py-1 font-bold text-green-deep">{dict.jobs.visa}</span>
        ) : null}
        {job.tags.map((t) => (
          <span key={t.zh} className="border border-line px-2 py-1">
            {t[lang]}
          </span>
        ))}
      </span>
    </Link>
  );
}

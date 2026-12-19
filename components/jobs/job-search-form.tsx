import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";
import type { Industry, L10n } from "@/lib/content/types";
import type { JobType } from "@/lib/content/load";
import type { JobFilter } from "@/lib/content/query";

const selectCls =
  "min-h-12 w-full border border-line-strong bg-white px-3 text-[15px] font-medium text-ink";

/** 岗位搜索（GET 到 /jobs）。首页首屏和岗位列表页共用。 */
export function JobSearchForm({
  lang,
  dict,
  industries,
  jobTypes,
  locations,
  value = {},
}: {
  lang: Locale;
  dict: Dictionary;
  industries: Industry[];
  jobTypes: JobType[];
  locations: L10n[];
  value?: JobFilter;
}) {
  const h = dict.home.hero;
  return (
    <form
      role="search"
      aria-label={h.searchLabel}
      action={localizedPath(lang, "/jobs")}
      method="get"
      className="flex flex-wrap items-end gap-3 bg-white p-4 text-ink"
    >
      <label className="flex min-w-[150px] flex-1 flex-col gap-1.5 text-[12px] font-bold text-muted">
        {h.jobType}
        <select name="jobType" defaultValue={value.jobType ?? ""} className={selectCls}>
          <option value="">{h.anyJobType}</option>
          {jobTypes.map((t) => (
            <option key={t.key} value={t.key}>
              {t.name[lang]}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-w-[150px] flex-1 flex-col gap-1.5 text-[12px] font-bold text-muted">
        {h.industry}
        <select name="industry" defaultValue={value.industry ?? ""} className={selectCls}>
          <option value="">{h.anyIndustry}</option>
          {industries.map((i) => (
            <option key={i.key} value={i.key}>
              {i.name[lang]}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-w-[150px] flex-1 flex-col gap-1.5 text-[12px] font-bold text-muted">
        {h.location}
        <select name="location" defaultValue={value.location ?? ""} className={selectCls}>
          <option value="">{h.anyLocation}</option>
          {locations.map((l) => (
            <option key={l.zh} value={l[lang]}>
              {l[lang]}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center gap-2 bg-green px-6 text-[16px] font-bold text-forest hover:bg-[#3ff09a]"
      >
        <MagnifyingGlass size={18} weight="bold" aria-hidden />
        {h.submit}
      </button>
    </form>
  );
}

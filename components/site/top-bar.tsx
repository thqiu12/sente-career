import Link from "next/link";
import { COMPANY } from "@/lib/company";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";
import { LangSwitcher } from "./lang-switcher";

/** 页头上方的细条：运营主体 + 許可番号（有才显示）+ 企业入口 + 语言切换。 */
export function TopBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div className="on-dark bg-forest text-[13px] text-on-forest">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1.5 sm:px-6">
        <p>
          {COMPANY.operator[lang]}
          {COMPANY.licenseNo ? (
            <span className="ml-2 inline-block">
              {dict.common.licenseLabel} <span className="whitespace-nowrap">{COMPANY.licenseNo}</span>
            </span>
          ) : null}
        </p>
        <div className="flex items-center gap-4">
          <Link href={localizedPath(lang, "/employers")} className="hidden hover:text-white sm:inline">
            {dict.nav.employerEntry}
          </Link>
          <LangSwitcher lang={lang} label={dict.nav.lang} className="text-white" />
        </div>
      </div>
    </div>
  );
}

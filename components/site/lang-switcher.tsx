"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { swapLocale } from "@/lib/i18n/paths";

const labels: Record<Locale, string> = { zh: "中文", ja: "日本語" };

/** 切换语言时停在同一页的另一语言版本。 */
export function LangSwitcher({
  lang,
  label,
  className = "",
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? `/${lang}`;
  return (
    <nav aria-label={label} className={`flex items-center gap-1 ${className}`}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 ? <span aria-hidden className="opacity-50">|</span> : null}
          <Link
            href={swapLocale(pathname, l)}
            hrefLang={l === "zh" ? "zh-CN" : "ja"}
            lang={l === "zh" ? "zh-CN" : "ja"}
            aria-current={l === lang ? "true" : undefined}
            className={`inline-flex min-h-8 items-center px-1.5 ${l === lang ? "font-bold" : "opacity-75 hover:opacity-100"}`}
          >
            {labels[l]}
          </Link>
        </span>
      ))}
    </nav>
  );
}

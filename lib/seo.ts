import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { htmlLang, isIndexable, locales, type Locale } from "./i18n/config";
import { localizedPath } from "./i18n/paths";

/** 统一生成每页的 title / canonical / hreflang / robots / OG。 */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages = Object.fromEntries(
    locales.filter(isIndexable).map((l) => [htmlLang(l), localizedPath(l, path)]),
  );
  return {
    title,
    description,
    alternates: { canonical: localizedPath(lang, path), languages },
    robots: isIndexable(lang) ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${localizedPath(lang, path)}`,
      locale: lang === "zh" ? "zh_CN" : "ja_JP",
      type: "website",
      siteName: "先手就职 SENTE CAREER",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

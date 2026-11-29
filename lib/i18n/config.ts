export const locales = ["zh", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

/**
 * 日文文案未经母语审校前为 false：ja 页面照常可访问（便于审校），
 * 但 noindex、不进 sitemap / hreflang。审校通过后改成 true。
 */
export const JA_REVIEWED = false;

export const isIndexable = (l: Locale) => l === "zh" || JA_REVIEWED;

export const htmlLang = (l: Locale) => (l === "zh" ? "zh-CN" : "ja");

export function hasLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        base: tag.trim().toLowerCase().split("-")[0],
        q: q ? Number(q.split("=")[1]) : 1,
      };
    })
    .filter((x) => x.base && !Number.isNaN(x.q))
    .sort((a, b) => b.q - a.q);
  for (const { base } of ranked) if (hasLocale(base)) return base;
  return defaultLocale;
}

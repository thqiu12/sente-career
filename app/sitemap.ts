import type { MetadataRoute } from "next";
import { loadInsights, loadJobs } from "@/lib/content/load";
import { htmlLang, isIndexable, locales } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/paths";
import { SITE_URL } from "@/lib/site";

const STATIC_PATHS = [
  "/",
  "/programs",
  "/jobs",
  "/consultants",
  "/schedule",
  "/insights",
  "/employers",
  "/about",
  "/contact",
  "/disclosure",
  "/privacy",
  "/terms",
];

/** 只收可索引的语言（日文审校前只有中文）；每条带同页面的其他语言版本。 */
export default function sitemap(): MetadataRoute.Sitemap {
  const langs = locales.filter(isIndexable);
  const jobPaths = loadJobs()
    .filter((j) => j.status === "open")
    .map((j) => `/jobs/${j.id}`);

  const entries: MetadataRoute.Sitemap = [];
  for (const lang of langs) {
    const insightPaths = loadInsights(lang).map((a) => `/insights/${a.slug}`);
    for (const path of [...STATIC_PATHS, ...jobPaths, ...insightPaths]) {
      entries.push({
        url: `${SITE_URL}${localizedPath(lang, path)}`,
        lastModified: new Date(),
        changeFrequency: path === "/" || path === "/jobs" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            langs.map((l) => [htmlLang(l), `${SITE_URL}${localizedPath(l, path)}`]),
          ),
        },
      });
    }
  }
  return entries;
}

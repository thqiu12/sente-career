import Link from "next/link";
import type { Insight } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

/** 首页市场洞察：没有文章时整块不渲染。 */
export function InsightsList({ lang, dict, items }: { lang: Locale; dict: Dictionary; items: Insight[] }) {
  if (items.length === 0) return null;
  const t = dict.home.insights;
  return (
    <section>
      <div className="mx-auto flex max-w-[1240px] flex-wrap gap-12 px-5 py-20 sm:px-6 sm:py-26">
        <div className="flex flex-[1_1_320px] flex-col gap-4">
          <span className="eyebrow text-green-deep">{t.eyebrow}</span>
          <h2 className="font-serif-cjk text-[30px] font-black leading-[1.35] sm:text-[40px]">{t.title}</h2>
          <p className="text-[16px] leading-[1.9] text-muted">{t.body}</p>
          <Link href={localizedPath(lang, "/insights")} className="font-bold">
            {t.more} →
          </Link>
        </div>
        <ul className="flex flex-[2_1_560px] flex-col border-t border-ink">
          {items.slice(0, 3).map((a) => (
            <li key={a.slug} className="border-b border-line">
              <Link
                href={localizedPath(lang, `/insights/${a.slug}`)}
                className="flex flex-wrap items-center justify-between gap-4 py-6"
              >
                <span className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-bold text-green-deep">{dict.insights.kinds[a.kind]}</span>
                  <b className="font-serif-cjk text-[20px]">{a.title}</b>
                </span>
                <span className="text-[14px] font-bold">{dict.common.readMore} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

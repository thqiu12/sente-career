import { Button } from "@/components/site/button";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

/** 两种课程 + 录播主题 + 单项加购。课程由知日株式会社提供，与 CCC 的职业介绍分开。 */
export function Tiers({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.programs;
  return (
    <section className="bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-20 sm:px-6">
        <ul className="grid grid-cols-1 border-l border-t border-ink lg:grid-cols-2">
          {p.tiers.map((t, i) => {
            const dark = i === 1;
            return (
              <li
                key={t.name}
                className={`flex flex-col gap-4 border-b border-r border-ink p-8 sm:p-9 ${dark ? "on-dark bg-forest text-white" : "bg-white"}`}
              >
                <h2 className="font-serif-cjk text-[26px] font-black">{t.name}</h2>
                <p className={`text-[15px] ${dark ? "text-on-forest" : "text-muted"}`}>{t.forWhom}</p>
                <p className="flex flex-wrap items-baseline gap-2">
                  <span className={`font-display text-[40px] font-extrabold leading-none tabular-nums ${dark ? "text-green" : ""}`}>{t.price}</span>
                  <span className="text-[14px]">{p.yen}</span>
                </p>
                <ul className="flex flex-col gap-2 text-[15px] leading-[1.8]">
                  {t.items.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-full bg-green" />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className={`mt-auto border-t pt-4 text-[14px] ${dark ? "border-forest-line" : "border-line"}`}>{t.validity}</p>
                <Button href={localizedPath(lang, "/contact")} variant={dark ? "green" : "forest"} className="mt-2">
                  {p.tierCta}
                </Button>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-1 gap-10 border border-line bg-white p-6 sm:p-9 lg:grid-cols-2">
          <div>
            <h3 className="text-[18px] font-bold">{p.topicsTitle}</h3>
            <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-[1.8]">
              {p.topics.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-[18px] font-bold">{p.addOnsTitle}</h3>
            <dl className="mt-4 text-[15px]">
              {p.addOns.map(([name, price]) => (
                <div key={name} className="flex justify-between gap-4 border-b border-line py-3">
                  <dt>{name}</dt>
                  <dd className="font-bold tabular-nums">{price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="border-l-4 border-green bg-white px-5 py-4 text-[15px] leading-[1.9]"><b>{dict.common.placementFree}</b> {p.separationNote}</p>
        <p className="text-[14px] leading-[1.9] text-muted">{p.provider}</p>
      </div>
    </section>
  );
}

import { Button } from "@/components/site/button";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

function Stones({ filled, dark }: { filled: number; dark?: boolean }) {
  return (
    <span className="flex gap-1.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-3 w-3 rounded-full ${
            i < filled ? "bg-green" : dark ? "border-2 border-white/30" : "border-2 border-ink/20"
          }`}
        />
      ))}
    </span>
  );
}

/** 三档课程卡 + 知日增值 + 完整对照表（<details> 展开）。 */
export function Tiers({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.programs;
  return (
    <section className="bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-20 sm:px-6">
        <ul className="grid grid-cols-1 border-l border-t border-ink lg:grid-cols-3">
          {p.tiers.map((t, i) => {
            const dark = i === 2;
            return (
              <li
                key={t.lv}
                className={`flex flex-col gap-4 border-b border-r border-ink p-8 sm:p-9 ${dark ? "on-dark bg-forest text-white" : "bg-white"}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-display text-[40px] font-extrabold leading-none ${dark ? "text-green" : ""}`}>
                    {t.lv}
                  </span>
                  <Stones filled={i + 1} dark={dark} />
                </div>
                <h2 className="font-serif-cjk text-[26px] font-black">{t.phase}</h2>
                <p className={`font-display text-[13px] font-bold tracking-[0.06em] ${dark ? "text-on-forest" : "text-muted"}`}>{t.en}</p>
                <p className={`text-[15px] leading-[1.9] ${dark ? "text-on-forest" : "text-muted"}`}>{t.desc}</p>
                <p className={`mt-auto flex justify-between gap-2 border-t pt-4 text-[14px] ${dark ? "border-forest-line" : "border-line"}`}>
                  <span>{t.validity}</span>
                  <span className="font-bold">{t.price}</span>
                </p>
                <Button
                  href={localizedPath(lang, "/contact")}
                  variant={dark ? "green" : "forest"}
                  className="mt-2"
                >
                  {p.tierCta}
                </Button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border border-line bg-white px-6 py-5">
          <b className="text-[15px]">{p.valueAddsLabel}</b>
          <ul className="flex flex-wrap gap-2">
            {p.valueAdds.map((v) => (
              <li key={v} className="bg-green-soft px-3 py-1.5 text-[14px]">
                {v}
              </li>
            ))}
          </ul>
        </div>

        <p className="border-l-4 border-green bg-white px-5 py-4 text-[15px] leading-[1.9]"><b>{dict.common.placementFree}</b> {p.separationNote}</p>

        <details className="group border border-ink bg-white">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-6 text-[16px] font-bold">
            {p.tableTitle}
            <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="overflow-x-auto border-t border-ink">
            <table className="w-full min-w-[560px] border-collapse text-[14px]">
              <thead>
                <tr className="bg-forest text-white">
                  {p.tableHead.map((h, i) => (
                    <th key={h} scope="col" className={`px-4 py-3 font-bold ${i === 0 ? "text-left" : "text-center"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.tableRows.map((r) => (
                  <tr key={r[0]} className="border-b border-line">
                    <th scope="row" className="px-4 py-3 text-left font-medium">
                      {r[0]}
                    </th>
                    {r.slice(1).map((c, i) => (
                      <td key={i} className={`px-4 py-3 text-center ${c === "-" ? "text-muted" : ""}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

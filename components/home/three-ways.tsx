import Link from "next/link";
import { SectionTitle } from "@/components/site/section-title";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

const targets = ["/programs", "/jobs", "/contact"];

export function ThreeWays({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const w = dict.home.ways;
  return (
    <section>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={w.eyebrow} title={w.title} />
        <ul className="grid grid-cols-1 border-l border-t border-ink md:grid-cols-3">
          {w.items.map((it, i) => {
            const dark = i === 1;
            return (
              <li
                key={it.tag}
                className={`flex flex-col gap-3.5 border-b border-r border-ink p-8 sm:p-9 ${dark ? "on-dark bg-forest text-white" : ""}`}
              >
                <span className={`flex flex-wrap items-center gap-2 font-display text-[14px] font-extrabold ${dark ? "text-green" : "text-green-deep"}`}>
                  {it.tag}
                  {it.badge ? (
                    <span className="bg-paper px-2 py-0.5 font-cjk text-[12px] font-bold text-ink">{it.badge}</span>
                  ) : null}
                </span>
                <h3 className="font-serif-cjk text-[24px] font-black">{it.title}</h3>
                <p className={`text-[15px] leading-[1.9] ${dark ? "text-on-forest" : "text-muted"}`}>{it.body}</p>
                <Link
                  href={localizedPath(lang, targets[i])}
                  className={`mt-auto pt-2 text-[15px] font-bold ${dark ? "text-green" : ""}`}
                >
                  {it.cta} →
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

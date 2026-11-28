import Link from "next/link";
import { SectionTitle } from "@/components/site/section-title";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function TwoPaths({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.programs.paths;
  return (
    <section>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
        <div className="grid grid-cols-1 border-l border-t border-ink lg:grid-cols-2">
          {t.items.map((it) => (
            <article key={it.title} className="flex flex-col gap-5 border-b border-r border-ink p-8 sm:p-10">
              <h3 className="font-serif-cjk text-[24px] font-black">{it.title}</h3>
              <p className="text-[14px] text-muted">{it.who}</p>
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-bold text-muted">{t.painLabel}</p>
                <ul className="flex flex-col gap-2 text-[15px] leading-[1.8]">
                  {it.pains.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 bg-ink/40" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2 bg-paper p-5">
                <p className="text-[13px] font-bold text-green-deep">{t.gainLabel}</p>
                <ul className="flex flex-col gap-2 text-[15px] leading-[1.8]">
                  {it.gains.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-full bg-green" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={localizedPath(lang, "/contact")} className="mt-auto font-bold">
                {it.cta} →
              </Link>
            </article>
          ))}
        </div>
        <p className="text-[15px] text-muted">{t.careerChange}</p>
      </div>
    </section>
  );
}

export function Moat({ dict }: { dict: Dictionary }) {
  const t = dict.programs.moat;
  return (
    <section className="on-dark bg-forest text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} tone="dark" />
        <ul className="grid grid-cols-1 gap-px bg-forest-line md:grid-cols-2">
          {t.items.map((it) => (
            <li key={it.title} className="flex flex-col gap-4 bg-forest p-8">
              <h3 className="font-serif-cjk text-[22px] font-black text-green">{it.title}</h3>
              <p className="text-[14px] text-on-forest">
                <span className="mr-2 font-bold">{t.themLabel}</span>
                <s>{it.them}</s>
              </p>
              <p className="text-[15px] leading-[1.9]">
                <span className="mr-2 font-bold text-green">{t.usLabel}</span>
                {it.us}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Toolkit({ dict }: { dict: Dictionary }) {
  const t = dict.programs.toolkit;
  return (
    <section>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
        <ul className="grid grid-cols-1 border-l border-t border-line-strong sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((it, i) => (
            <li key={it.title} className="flex flex-col gap-2.5 border-b border-r border-line-strong p-7">
              <span className="font-display text-[13px] font-extrabold text-green-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[19px] font-bold">{it.title}</h3>
              <p className="text-[13px] font-bold text-muted">{it.sub}</p>
              <p className="text-[14px] leading-[1.8] text-muted">{it.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process({ dict }: { dict: Dictionary }) {
  const t = dict.programs.process;
  return (
    <section className="bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} />
        <ol className="grid grid-cols-1 border-t-4 border-ink sm:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2.5 border-b border-r border-line bg-white px-5 pb-7 pt-6">
              <span className="font-display text-[22px] font-extrabold text-green-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif-cjk text-[18px] font-black">{s.title}</h3>
              <p className="text-[14px] leading-[1.8] text-muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.programs.faq;
  return (
    <section>
      <div className="mx-auto flex max-w-[960px] flex-col gap-10 px-5 py-20 sm:px-6 sm:py-26">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} />
        <div className="flex flex-col border-t border-ink">
          {t.items.map((it) => (
            <details key={it.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold">
                {it.q}
                <span aria-hidden className="text-green-deep transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="pb-6 text-[15px] leading-[1.9] text-muted">{it.a}</p>
            </details>
          ))}
        </div>
        <Link href={localizedPath(lang, "/contact")} className="self-start font-bold">
          {t.more} →
        </Link>
      </div>
    </section>
  );
}

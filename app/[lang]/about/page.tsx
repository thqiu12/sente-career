import { CheckerWave } from "@/components/brand";
import { ClosingCta } from "@/components/home/closing-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { COMPANY } from "@/lib/company";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/about", dict.meta.aboutTitle, dict.meta.aboutDesc);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.about;
  // 会社概要只列有值的行，不放占位
  const rows = [
    [t.rows.operator, COMPANY.operator[lang]],
    [t.rows.brand, t.brand],
    [t.rows.parent, COMPANY.parentBrand[lang]],
    [t.rows.license, COMPANY.licenseNo],
    [t.rows.haken, COMPANY.hakenNo],
    [t.rows.scope, COMPANY.licenseScope?.[lang] ?? null],
    [t.rows.address, COMPANY.address?.[lang] ?? null],
    [t.rows.office, COMPANY.office?.[lang] ?? null],
    [t.rows.representative, COMPANY.representative?.[lang] ?? null],
    [t.rows.founded, COMPANY.founded],
  ].filter((r): r is [string, string] => Boolean(r[1]));

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        aside={<CheckerWave className="hidden h-[220px] w-auto lg:block" />}
      />
      <section>
        <div className="mx-auto flex max-w-[860px] flex-col gap-7 px-5 py-20 sm:px-6">
          {t.story.map((p, i) => (
            <p key={i} className="text-[18px] leading-[2]">
              {p}
            </p>
          ))}
          <blockquote className="border-l-4 border-green pl-6 font-serif-cjk text-[26px] font-black leading-[1.6]">
            {t.quote}
          </blockquote>
        </div>
      </section>
      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 px-5 py-16 sm:px-6 md:grid-cols-2">
          <div className="flex flex-col gap-4 bg-white p-8">
            <h2 className="font-serif-cjk text-[22px] font-black text-green-deep">{t.keepTitle}</h2>
            <ul className="flex flex-col gap-3 text-[16px]">
              {t.keep.map((k) => (
                <li key={k} className="flex gap-3">
                  <span aria-hidden className="mt-[0.45em] h-3 w-3 shrink-0 rounded-full bg-green" />
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 bg-white p-8">
            <h2 className="font-serif-cjk text-[22px] font-black">{t.rejectTitle}</h2>
            <ul className="flex flex-col gap-3 text-[16px] text-muted">
              {t.reject.map((k) => (
                <li key={k} className="flex gap-3">
                  <span aria-hidden className="mt-[0.45em] h-3 w-3 shrink-0 border-2 border-ink/30" />
                  {k}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section>
        <div className="mx-auto flex max-w-[860px] flex-col gap-8 px-5 py-20 sm:px-6">
          <SectionTitle eyebrow={t.companyEyebrow} title={t.companyTitle} />
          <dl className="grid grid-cols-[minmax(110px,180px)_1fr] border-t border-ink text-[15px]">
            {rows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="border-b border-line py-4 pr-4 font-bold">{k}</dt>
                <dd className="border-b border-line py-4">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}

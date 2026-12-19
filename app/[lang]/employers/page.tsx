import Link from "next/link";
import { Button } from "@/components/site/button";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { COMPANY } from "@/lib/company";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/employers">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/employers", dict.meta.employersTitle, dict.meta.employersDesc);
}

export default async function EmployersPage({ params }: PageProps<"/[lang]/employers">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.employers;
  const contact = localizedPath(lang, "/contact?type=employer");
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub}>
        <Button href={contact} variant="green" className="self-start">
          {t.cta}
        </Button>
      </PageHero>

      <section>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6">
          <SectionTitle eyebrow={t.whyEyebrow} title={t.whyTitle} />
          <ul className="grid grid-cols-1 border-l border-t border-ink sm:grid-cols-2">
            {t.why.map((w, i) => (
              <li key={w.title} className="flex flex-col gap-3 border-b border-r border-ink p-7">
                <span className="font-display text-[14px] font-extrabold text-green-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif-cjk text-[21px] font-black">{w.title}</h3>
                <p className="text-[14px] leading-[1.9] text-muted">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 pb-20 sm:px-6">
          <SectionTitle eyebrow={t.servicesEyebrow} title={t.servicesTitle} />
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {t.services.map((s) => {
              const haken = s.key === "haken";
              const no = haken ? COMPANY.hakenNo : COMPANY.licenseNo;
              return (
                <li
                  key={s.key}
                  className={`flex flex-col gap-4 p-8 ${haken ? "on-dark bg-forest text-white" : "border border-ink"}`}
                >
                  <h3 className="font-serif-cjk text-[24px] font-black">{s.title}</h3>
                  <p className={`text-[15px] leading-[1.9] ${haken ? "text-on-forest" : "text-muted"}`}>{s.body}</p>
                  <ul className="flex flex-col gap-2 text-[15px]">
                    {s.points.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.5em] h-2.5 w-2.5 shrink-0 rounded-full bg-green" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  {no ? (
                    <p className={`mt-auto pt-2 text-[13px] ${haken ? "text-on-forest" : "text-muted"}`}>
                      {t.servicesLicense} <span className="whitespace-nowrap">{no}</span>
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <p className="text-[14px] leading-[1.8] text-muted">{t.servicesNote}</p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-11 px-5 py-20 sm:px-6">
          <SectionTitle eyebrow={t.flowEyebrow} title={t.flowTitle} />
          <ol className="grid grid-cols-1 border-t-4 border-ink sm:grid-cols-2 lg:grid-cols-4">
            {t.flow.map((f, i) => (
              <li key={f.title} className="flex flex-col gap-2.5 border-b border-r border-line bg-white px-6 pb-7 pt-6">
                <span className="font-display text-[22px] font-extrabold text-green-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif-cjk text-[19px] font-black">{f.title}</h3>
                <p className="text-[14px] leading-[1.8] text-muted">{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 px-5 py-20 sm:px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 border border-ink p-8">
            <h2 className="font-serif-cjk text-[24px] font-black">{t.feeTitle}</h2>
            <p className="text-[15px] leading-[1.9] text-muted">{t.feeBody}</p>
            <Link href={localizedPath(lang, "/disclosure")} className="font-bold">
              {t.feeLink} →
            </Link>
          </div>
          <div className="flex flex-col gap-4 border-l-4 border-green bg-paper p-8">
            <h2 className="text-[20px] font-bold">{t.poolTitle}</h2>
            <p className="text-[15px] leading-[1.9] text-muted">{t.poolBody}</p>
          </div>
        </div>
      </section>

      <section className="on-dark bg-forest text-white">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-6">
          <h2 className="font-serif-cjk text-[26px] font-black sm:text-[32px]">{t.ctaTitle}</h2>
          <Button href={contact} variant="green">
            {t.cta}
          </Button>
        </div>
      </section>
    </>
  );
}

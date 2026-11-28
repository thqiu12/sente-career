import { COMPANY } from "@/lib/company";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

const LOOKUP_URL = "https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/";

export async function generateMetadata({ params }: PageProps<"/[lang]/disclosure">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/disclosure", dict.meta.disclosureTitle, dict.meta.disclosureDesc);
}

/** 许可信息（取自許可証）+ 官方查询入口；手数料、返戻金有内容才显示。 */
export default async function DisclosurePage({ params }: PageProps<"/[lang]/disclosure">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.disclosure;
  const r = dict.about.rows;
  const d = COMPANY.disclosure;
  const span = (from: string | null, until: string | null) =>
    from && until ? `${from} – ${until}` : null;
  const rows = [
    [r.operator, COMPANY.operator[lang]],
    [r.license, COMPANY.licenseNo],
    [r.validity, span(COMPANY.licenseFrom, COMPANY.licenseUntil)],
    [r.scope, COMPANY.licenseScope?.[lang] ?? null],
    [r.haken, COMPANY.hakenNo],
    [r.hakenValidity, span(COMPANY.hakenFrom, COMPANY.hakenUntil)],
    [r.address, COMPANY.address?.[lang] ?? null],
    [r.office, COMPANY.office?.[lang] ?? null],
  ].filter((x): x is [string, string] => Boolean(x[1]));
  return (
    <article className="mx-auto flex max-w-[860px] flex-col gap-8 px-5 py-16 sm:px-6">
      <h1 className="font-serif-cjk text-[30px] font-black sm:text-[38px]">{t.title}</h1>
      <p className="text-[16px] leading-[2]">{t.intro}</p>
      <dl className="grid grid-cols-[minmax(110px,200px)_1fr] border-t border-ink text-[15px]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="border-b border-line py-4 pr-4 font-bold">{k}</dt>
            <dd className="border-b border-line py-4">{v}</dd>
          </div>
        ))}
      </dl>
      {d ? (
        <>
          <section className="flex flex-col gap-2">
            <h2 className="text-[19px] font-bold">{t.feeTitle}</h2>
            <p className="text-[15px] leading-[2] text-muted">{d.feeNote[lang]}</p>
          </section>
          <section className="flex flex-col gap-2">
            <h2 className="text-[19px] font-bold">{t.refundTitle}</h2>
            <p className="text-[15px] leading-[2] text-muted">{d.refundNote[lang]}</p>
          </section>
        </>
      ) : null}
      <section className="flex flex-col gap-2">
        <h2 className="text-[19px] font-bold">{t.lookupTitle}</h2>
        <p className="text-[15px] leading-[2] text-muted">{t.lookupBody}</p>
        <a href={LOOKUP_URL} target="_blank" rel="noopener noreferrer" className="self-start font-bold underline underline-offset-4">
          {t.lookupLink}
        </a>
      </section>
    </article>
  );
}

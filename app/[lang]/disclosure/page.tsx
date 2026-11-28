import { COMPANY } from "@/lib/company";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/disclosure">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/disclosure", dict.meta.disclosureTitle, dict.meta.disclosureDesc);
}

/** 職業安定法に基づく情報提供。数据由运营方提供，未提供时显示「准备中」（且计入上线阻塞）。 */
export default async function DisclosurePage({ params }: PageProps<"/[lang]/disclosure">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.disclosure;
  const d = COMPANY.disclosure;
  return (
    <article className="mx-auto flex max-w-[860px] flex-col gap-8 px-5 py-16 sm:px-6">
      <h1 className="font-serif-cjk text-[30px] font-black sm:text-[38px]">{t.title}</h1>
      <p className="text-[16px] leading-[2]">{t.intro}</p>
      {COMPANY.licenseNo ? (
        <p className="text-[15px]">
          <b>{dict.common.licenseLabel}</b>　{COMPANY.licenseNo}
        </p>
      ) : null}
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
          <section className="flex flex-col gap-3">
            <h2 className="text-[19px] font-bold">{t.placementsTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-[15px]">
                <thead>
                  <tr className="bg-forest text-white">
                    {[t.cols.year, t.cols.total, t.cols.indefinite, t.cols.left].map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 text-left font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {d.placements.map((r) => (
                    <tr key={r.fiscalYear} className="border-b border-line">
                      <th scope="row" className="px-4 py-3 text-left font-medium">
                        {r.fiscalYear}
                      </th>
                      <td className="px-4 py-3">{r.total}{t.unit}</td>
                      <td className="px-4 py-3">{r.indefinite}{t.unit}</td>
                      <td className="px-4 py-3">{r.leftWithin6m}{t.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <p className="border border-line bg-paper px-6 py-8 text-[16px] text-muted">{t.pending}</p>
      )}
    </article>
  );
}

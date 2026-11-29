import Image from "next/image";
import { PageHero } from "@/components/site/page-hero";
import { PlacementScopeNote } from "@/components/site/placement-scope-note";
import { COMPANY } from "@/lib/company";
import { loadJob } from "@/lib/content/load";
import { fmt } from "@/lib/i18n/format";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/contact", dict.meta.contactTitle, dict.meta.contactDesc);
}

const pick = (v: string | string[] | undefined) => (typeof v === "string" && v ? v : undefined);

export default async function ContactPage({ params, searchParams }: PageProps<"/[lang]/contact">) {
  const { dict } = await resolvePage(params);
  const sp = await searchParams;
  // 只显示真实存在的岗位编号：不把网址参数原样回显，防止被拿来在官网上挂任意文字
  const jobId = pick(sp.job);
  const job = jobId ? loadJob(jobId)?.id : undefined;
  const employer = pick(sp.type) === "employer";
  const t = dict.contact;
  const channels = [
    { name: t.wechat, qr: COMPANY.wechatQr, id: COMPANY.wechatId },
    { name: t.line, qr: COMPANY.lineQr, id: COMPANY.lineId },
  ].filter((c) => c.qr);

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      <section>
        <div className="mx-auto flex max-w-[960px] flex-col gap-8 px-5 py-16 sm:px-6">
          {job ? (
            <p className="border-l-4 border-green bg-paper px-5 py-4 text-[15px] font-bold">
              {fmt(t.jobNote, { id: job })}
            </p>
          ) : null}
          {employer ? <p className="text-[15px] text-muted">{t.employerNote}</p> : null}
          {employer ? null : <PlacementScopeNote dict={dict} />}
          {channels.length ? (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {channels.map((c) => (
                <li key={c.name} className="flex flex-col items-center gap-4 border border-ink p-8">
                  <h2 className="text-[20px] font-bold">{c.name}</h2>
                  <Image
                    src={c.qr as string}
                    alt={fmt(t.qrAlt, { channel: c.name })}
                    width={200}
                    height={200}
                    className="h-[200px] w-[200px]"
                  />
                  {c.id ? (
                    <p className="text-[15px]">
                      <span className="text-muted">{t.idLabel}：</span>
                      <b className="font-display tracking-[0.04em]">{c.id}</b>
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col gap-3 border border-line bg-paper px-8 py-12">
              <h2 className="font-serif-cjk text-[24px] font-black">{t.pendingTitle}</h2>
              <p className="text-[16px] leading-[1.9] text-muted">{t.pendingBody}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

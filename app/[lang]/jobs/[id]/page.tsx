import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/site/button";
import { PlacementScopeNote } from "@/components/site/placement-scope-note";
import { loadIndustries, loadJob, loadJobs } from "@/lib/content/load";
import { locales } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n/format";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const open = loadJobs().filter((j) => j.status === "open");
  return locales.flatMap((lang) => open.map((j) => ({ lang, id: j.id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/jobs/[id]">) {
  const { lang, dict } = await resolvePage(params);
  const { id } = await params;
  const job = loadJob(id);
  if (!job) return {};
  // 按字符（码点）截断，避免切在 emoji 中间
  const desc = Array.from(job.description[lang]).slice(0, 120).join("");
  return pageMetadata(lang, `/jobs/${id}`, `${job.title[lang]}｜${dict.meta.jobsTitle}`, desc);
}

export default async function JobPage({ params }: PageProps<"/[lang]/jobs/[id]">) {
  const { lang, dict } = await resolvePage(params);
  const { id } = await params;
  const job = loadJob(id);
  if (!job || job.status !== "open") notFound();
  const t = dict.jobs;
  const industry = loadIndustries().find((i) => i.key === job.industry);
  const rows: [string, string][] = [
    [t.company, job.company[lang]],
    [t.location, job.location[lang]],
    [t.salary, job.salaryNote ? job.salaryNote[lang] : t.salaryAsk],
    ...(industry ? ([[t.industry, industry.name[lang]]] as [string, string][]) : []),
    [t.jobId, job.id],
  ];
  return (
    <article className="mx-auto flex max-w-[960px] flex-col gap-10 px-5 py-14 sm:px-6">
      <Link href={localizedPath(lang, "/jobs")} className="text-[14px] font-bold">
        ← {t.back}
      </Link>
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2 text-[12px]">
          {job.visaSupport ? <span className="bg-green-soft px-2 py-1 font-bold text-green-deep">{t.visa}</span> : null}
          {job.tags.map((x) => (
            <span key={x.zh} className="border border-line px-2 py-1">
              {x[lang]}
            </span>
          ))}
        </div>
        <h1 className="font-serif-cjk text-[30px] font-black leading-[1.35] sm:text-[40px]">{job.title[lang]}</h1>
        <p className="text-[13px] text-muted">{fmt(t.updated, { date: job.updatedAt })}</p>
      </header>
      <dl className="grid grid-cols-[120px_1fr] border-t border-ink text-[15px]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="border-b border-line py-4 font-bold">{k}</dt>
            <dd className="border-b border-line py-4">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="whitespace-pre-line text-[16px] leading-[1.9]">{job.description[lang]}</div>
      <PlacementScopeNote dict={dict} />
      <aside className="on-dark flex flex-col gap-4 bg-forest p-8 text-white">
        <p className="text-[15px] leading-[1.9] text-on-forest">{t.askNote}</p>
        <Button href={localizedPath(lang, `/contact?job=${encodeURIComponent(job.id)}`)} variant="green" className="self-start">
          {t.ask}
        </Button>
      </aside>
    </article>
  );
}

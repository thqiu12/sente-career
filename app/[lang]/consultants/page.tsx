import { ConsultantCard } from "@/components/consultants/consultant-card";
import { IndustryGrid } from "@/components/home/industry-grid";
import { EmptyState } from "@/components/site/empty-state";
import { PageHero } from "@/components/site/page-hero";
import { loadConsultants, loadIndustries, loadJobs } from "@/lib/content/load";
import { industryStats } from "@/lib/content/query";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/consultants">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/consultants", dict.meta.consultantsTitle, dict.meta.consultantsDesc);
}

export default async function ConsultantsPage({ params }: PageProps<"/[lang]/consultants">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.consultants;
  const industries = loadIndustries();
  const consultants = loadConsultants();
  const grouped = industries
    .map((ind) => ({ ind, list: consultants.filter((c) => c.industry === ind.key) }))
    .filter((g) => g.list.length > 0);

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      <section className="bg-paper">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
          <IndustryGrid lang={lang} dict={dict} stats={industryStats(industries, loadJobs(), consultants)} showTitle={false} />
        </div>
      </section>
      <section>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 py-14 sm:px-6">
          {grouped.length ? (
            grouped.map(({ ind, list }) => (
              <div key={ind.key} id={ind.key} className="flex flex-col gap-6">
                <h2 className="font-serif-cjk text-[26px] font-black">{ind.name[lang]}</h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {list.map((c) => (
                    <ConsultantCard key={c.id} lang={lang} c={c} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <EmptyState title={t.emptyTitle} body={t.emptyBody} cta={t.emptyCta} href={localizedPath(lang, "/contact")} />
          )}
        </div>
      </section>
    </>
  );
}

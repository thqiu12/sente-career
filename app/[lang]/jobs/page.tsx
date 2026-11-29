import Link from "next/link";
import { JobCard } from "@/components/jobs/job-card";
import { JobSearchForm } from "@/components/jobs/job-search-form";
import { EmptyState } from "@/components/site/empty-state";
import { PageHero } from "@/components/site/page-hero";
import { PlacementScopeNote } from "@/components/site/placement-scope-note";
import { loadIndustries, loadJobTypes, loadJobs, loadLocations } from "@/lib/content/load";
import { filterJobs, type JobFilter } from "@/lib/content/query";
import { fmt } from "@/lib/i18n/format";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/jobs">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/jobs", dict.meta.jobsTitle, dict.meta.jobsDesc);
}

const pick = (v: string | string[] | undefined) => (typeof v === "string" && v ? v : undefined);

export default async function JobsPage({ params, searchParams }: PageProps<"/[lang]/jobs">) {
  const { lang, dict } = await resolvePage(params);
  const sp = await searchParams;
  const filter: JobFilter = {
    industry: pick(sp.industry),
    jobType: pick(sp.jobType),
    location: pick(sp.location),
  };
  const all = loadJobs();
  const jobs = filterJobs(all, filter);
  const filtered = Boolean(filter.industry || filter.jobType || filter.location);
  const t = dict.jobs;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub}>
        <JobSearchForm
          lang={lang}
          dict={dict}
          industries={loadIndustries()}
          jobTypes={loadJobTypes()}
          locations={loadLocations(all)}
          value={filter}
        />
      </PageHero>
      <section>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-14 sm:px-6">
          <PlacementScopeNote dict={dict} />
          {jobs.length ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[15px] font-bold" aria-live="polite">
                  {fmt(t.results, { n: jobs.length })}
                </p>
                {filtered ? (
                  <Link href={localizedPath(lang, "/jobs")} className="text-[14px] font-bold">
                    {t.reset}
                  </Link>
                ) : null}
              </div>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {jobs.map((j) => (
                  <li key={j.id}>
                    <JobCard lang={lang} dict={dict} job={j} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              title={t.emptyTitle}
              body={t.emptyBody}
              cta={t.emptyCta}
              href={localizedPath(lang, "/contact")}
            />
          )}
        </div>
      </section>
    </>
  );
}

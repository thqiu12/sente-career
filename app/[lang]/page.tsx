import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/home/closing-cta";
import { ConsultantGrid } from "@/components/home/consultant-grid";
import { EmployerBand } from "@/components/home/employer-band";
import { HeroSearch } from "@/components/home/hero-search";
import { IndustryGrid } from "@/components/home/industry-grid";
import { InsightsList } from "@/components/home/insights-list";
import { LogoStrip } from "@/components/home/logo-strip";
import { ScheduleTimeline } from "@/components/home/schedule-timeline";
import { ThreeWays } from "@/components/home/three-ways";
import {
  loadConsultants,
  loadIndustries,
  loadInsights,
  loadJobTypes,
  loadJobs,
  loadLocations,
  loadPartnerLogos,
  loadScheduleViews,
} from "@/lib/content/load";
import { filterJobs, industryStats } from "@/lib/content/query";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

// 就活日程的「现在」随日期变化：每天重新生成一次
export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDictionary(lang);
  return pageMetadata(lang, "/", d.meta.homeTitle, d.meta.homeDesc);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const jobs = loadJobs();
  const consultants = loadConsultants();
  const industries = loadIndustries();
  const featured = filterJobs(jobs, {}).find((j) => j.recommended) ?? null;
  const schedule = loadScheduleViews(new Date());
  const s = dict.home.schedule;

  return (
    <>
      <HeroSearch
        lang={lang}
        dict={dict}
        industries={industries}
        jobTypes={loadJobTypes()}
        locations={loadLocations(jobs)}
        featured={featured}
      />
      <LogoStrip logos={loadPartnerLogos()} label={dict.home.logos.label} />
      <ThreeWays lang={lang} dict={dict} />
      <IndustryGrid lang={lang} dict={dict} stats={industryStats(industries, jobs, consultants)} />
      {schedule.length ? (
        <section>
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-20 sm:px-6 sm:py-26">
            <ScheduleTimeline
              lang={lang}
              years={schedule}
              eyebrow={s.eyebrow}
              labels={{
                title: s.title,
                yearTab: s.yearTab,
                yearTabs: s.yearTabs,
                disclaimer: s.disclaimer,
                now: s.now,
                help: s.help,
              }}
            />
            <Link href={localizedPath(lang, "/schedule")} className="self-start font-bold">
              {s.more} →
            </Link>
          </div>
        </section>
      ) : null}
      <ConsultantGrid lang={lang} dict={dict} consultants={consultants} industries={industries} />
      <EmployerBand lang={lang} dict={dict} />
      <InsightsList lang={lang} dict={dict} items={loadInsights(lang)} />
      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}

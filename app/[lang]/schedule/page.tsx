import { ScheduleTimeline } from "@/components/home/schedule-timeline";
import { Button } from "@/components/site/button";
import { PageHero } from "@/components/site/page-hero";
import { loadScheduleViews } from "@/lib/content/load";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 86400;

export async function generateMetadata({ params }: PageProps<"/[lang]/schedule">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/schedule", dict.meta.scheduleTitle, dict.meta.scheduleDesc);
}

export default async function SchedulePage({ params }: PageProps<"/[lang]/schedule">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.schedule;
  const s = dict.home.schedule;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      <section>
        <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-16 sm:px-6">
          <ScheduleTimeline
            lang={lang}
            years={loadScheduleViews(new Date())}
            eyebrow={s.eyebrow}
            showHelp
            labels={{
              title: s.title,
              yearTab: s.yearTab,
              yearTabs: s.yearTabs,
              disclaimer: s.disclaimer,
              now: s.now,
              help: `${t.help}：`,
            }}
          />
          <Button href={localizedPath(lang, "/programs")} variant="forest" className="self-start">
            {t.toPrograms}
          </Button>
        </div>
      </section>
    </>
  );
}

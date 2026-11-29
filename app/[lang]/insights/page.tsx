import Link from "next/link";
import { EmptyState } from "@/components/site/empty-state";
import { PageHero } from "@/components/site/page-hero";
import { loadInsights } from "@/lib/content/load";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/insights">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/insights", dict.meta.insightsTitle, dict.meta.insightsDesc);
}

export default async function InsightsPage({ params }: PageProps<"/[lang]/insights">) {
  const { lang, dict } = await resolvePage(params);
  const t = dict.insights;
  const items = loadInsights(lang);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
      <section>
        <div className="mx-auto max-w-[960px] px-5 py-14 sm:px-6">
          {items.length ? (
            <ul className="flex flex-col border-t border-ink">
              {items.map((a) => (
                <li key={a.slug} className="border-b border-line">
                  <Link href={localizedPath(lang, `/insights/${a.slug}`)} className="flex flex-col gap-2 py-7">
                    <span className="text-[12px] font-bold text-green-deep">
                      {t.kinds[a.kind]} · {a.date}
                    </span>
                    <b className="font-serif-cjk text-[22px]">{a.title}</b>
                    <span className="text-[15px] leading-[1.8] text-muted">{a.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={t.emptyTitle} body={t.emptyBody} cta={t.emptyCta} href={localizedPath(lang, "/contact")} />
          )}
        </div>
      </section>
    </>
  );
}

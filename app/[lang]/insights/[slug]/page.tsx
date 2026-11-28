import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/site/button";
import { loadInsight, loadInsights } from "@/lib/content/load";
import { locales } from "@/lib/i18n/config";
import { resolvePage } from "@/lib/i18n/page";
import { localizedPath } from "@/lib/i18n/paths";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => loadInsights(lang).map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/insights/[slug]">) {
  const { lang } = await resolvePage(params);
  const { slug } = await params;
  const a = loadInsight(lang, slug);
  if (!a) return {};
  return pageMetadata(lang, `/insights/${slug}`, a.title, a.summary);
}

export default async function InsightPage({ params }: PageProps<"/[lang]/insights/[slug]">) {
  const { lang, dict } = await resolvePage(params);
  const { slug } = await params;
  const a = loadInsight(lang, slug);
  if (!a) notFound();
  const t = dict.insights;
  return (
    <article className="mx-auto flex max-w-[760px] flex-col gap-8 px-5 py-14 sm:px-6">
      <Link href={localizedPath(lang, "/insights")} className="text-[14px] font-bold">
        ← {t.back}
      </Link>
      <header className="flex flex-col gap-3">
        <span className="text-[13px] font-bold text-green-deep">
          {t.kinds[a.kind]} · {a.date}
        </span>
        <h1 className="font-serif-cjk text-[30px] font-black leading-[1.4] sm:text-[40px]">{a.title}</h1>
        <p className="text-[17px] leading-[1.9] text-muted">{a.summary}</p>
      </header>
      <div className="flex flex-col gap-5 border-t border-ink pt-8 text-[17px] leading-[2]">
        {a.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {a.download ? (
        <Button href={a.download} variant="forest" className="self-start">
          {t.download}
        </Button>
      ) : null}
    </article>
  );
}

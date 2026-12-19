import { ClosingCta } from "@/components/home/closing-cta";
import { Faq, Moat, Process, Toolkit, TwoPaths } from "@/components/programs/story";
import { Tiers } from "@/components/programs/tiers";
import { PageHero } from "@/components/site/page-hero";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/programs">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/programs", dict.meta.programsTitle, dict.meta.programsDesc);
}

export default async function ProgramsPage({ params }: PageProps<"/[lang]/programs">) {
  const { lang, dict } = await resolvePage(params);
  const p = dict.programs;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      <Tiers lang={lang} dict={dict} />
      <TwoPaths lang={lang} dict={dict} />
      <Moat dict={dict} />
      <Toolkit dict={dict} />
      <Process dict={dict} />
      <Faq lang={lang} dict={dict} />
      <ClosingCta lang={lang} dict={dict} />
    </>
  );
}

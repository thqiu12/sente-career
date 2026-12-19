import { LegalPage } from "@/components/site/legal-page";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/terms", dict.meta.termsTitle, dict.meta.termsDesc);
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { dict } = await resolvePage(params);
  return <LegalPage {...dict.terms} />;
}

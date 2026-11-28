import { LegalPage } from "@/components/site/legal-page";
import { resolvePage } from "@/lib/i18n/page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang, dict } = await resolvePage(params);
  return pageMetadata(lang, "/privacy", dict.meta.privacyTitle, dict.meta.privacyDesc);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { dict } = await resolvePage(params);
  return <LegalPage {...dict.privacy} />;
}

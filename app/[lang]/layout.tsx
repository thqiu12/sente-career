import type { Viewport } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TopBar } from "@/components/site/top-bar";
import { COMPANY } from "@/lib/company";
import { hasLocale, htmlLang, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SITE_URL } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

// 内页标题自动加品牌后缀（首页与 layout 同一段，不套模板，用自己的完整标题）
export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { template: `%s｜${dict.meta.siteName}`, default: dict.meta.homeTitle },
  };
}

export const viewport: Viewport = {
  themeColor: "#072c1a",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: dict.meta.siteName,
    alternateName: "SENTE CAREER",
    url: `${SITE_URL}/${lang}`,
    description: dict.meta.homeDesc,
    areaServed: "JP",
    legalName: COMPANY.operator[lang],
    parentOrganization: { "@type": "Organization", name: COMPANY.parentBrand[lang] },
    knowsLanguage: ["zh", "ja"],
  };

  return (
    <html lang={htmlLang(lang)} className={archivo.variable}>
      <body className="min-h-[100dvh]">
        <a href="#main" className="skip-link">
          {dict.nav.skip}
        </a>
        <TopBar lang={lang} dict={dict} />
        <SiteHeader lang={lang} dict={dict} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} dict={dict} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

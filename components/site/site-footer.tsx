import Link from "next/link";
import { SenteLockup } from "@/components/brand";
import { COMPANY } from "@/lib/company";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = (path: string) => localizedPath(lang, path);
  const cols = [
    {
      title: dict.footer.seekers,
      links: [
        { href: p("/jobs"), label: dict.nav.jobs },
        { href: p("/programs"), label: dict.nav.programs },
        { href: p("/consultants"), label: dict.nav.consultants },
        { href: p("/schedule"), label: dict.nav.schedule },
        { href: p("/insights"), label: dict.nav.insights },
      ],
    },
    {
      title: dict.footer.employers,
      links: [
        { href: p("/employers"), label: dict.footer.talentPool },
        { href: p("/disclosure"), label: dict.footer.disclosure },
      ],
    },
    {
      title: dict.footer.company,
      links: [
        { href: p("/about"), label: dict.nav.about },
        { href: p("/contact"), label: dict.nav.contact },
        { href: p("/privacy"), label: dict.footer.privacy },
        { href: p("/terms"), label: dict.footer.terms },
      ],
    },
  ];
  return (
    <footer className="on-dark bg-forest text-on-forest">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-10 pt-16 sm:px-6">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex flex-col gap-4">
            <SenteLockup tone="paper" />
            <p className="text-[14px] leading-[1.9]">
              {COMPANY.operator[lang]}
              {COMPANY.parentBrand ? (
                <>
                  <br />
                  {COMPANY.parentBrand[lang]}
                  {dict.common.parentBy ? ` ${dict.common.parentBy}` : ""}
                </>
              ) : null}
              {COMPANY.licenseNo ? (
                <>
                  <br />
                  {dict.common.licenseLabel} {COMPANY.licenseNo}
                </>
              ) : null}
              {COMPANY.hakenNo ? (
                <>
                  <br />
                  {dict.common.hakenLabel} {COMPANY.hakenNo}
                </>
              ) : null}
              {COMPANY.address ? (
                <>
                  <br />
                  {COMPANY.address[lang]}
                </>
              ) : null}
            </p>
          </div>
          <nav aria-label={dict.nav.footerNav} className="flex flex-wrap gap-12 text-[14px]">
            {cols.map((c) => (
              <div key={c.title} className="flex flex-col gap-3">
                <p className="font-bold text-white">{c.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="border-t border-forest-line pt-6 font-display text-[13px]">
          © {new Date().getFullYear()} CCC株式会社
        </p>
      </div>
    </footer>
  );
}

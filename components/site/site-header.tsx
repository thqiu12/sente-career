import Link from "next/link";
import { SenteLockup } from "@/components/brand";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";
import { MobileMenu } from "./mobile-menu";
import { navItems } from "./nav-items";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = navItems(dict).map((it) => ({ ...it, href: localizedPath(lang, it.href) }));
  const cta = { href: localizedPath(lang, "/contact"), label: dict.nav.contact };
  // 不要给 header 加 backdrop-filter：它会让手机菜单的 fixed 定位相对 header 计算，菜单被裁掉
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-5 py-3 sm:px-6">
        <Link
          href={localizedPath(lang, "/")}
          aria-label={`SENTE CAREER 先手就職 · ${dict.nav.home}`}
          className="relative z-30"
        >
          <SenteLockup />
        </Link>
        <nav aria-label={dict.nav.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-[15px] font-medium">
            {items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="py-2 hover:text-green-deep">
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={cta.href}
            className="hidden min-h-11 items-center whitespace-nowrap bg-green px-5 text-[15px] font-bold text-forest hover:bg-[#3ff09a] sm:inline-flex"
          >
            {cta.label}
          </Link>
          <MobileMenu
            items={items}
            cta={cta}
            labels={{ open: dict.nav.menu, close: dict.nav.close, nav: dict.nav.mainNav }}
          />
        </div>
      </div>
    </header>
  );
}

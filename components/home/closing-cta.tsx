import { Button } from "@/components/site/button";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function ClosingCta({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.home.closing;
  return (
    <section className="bg-green">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-16 sm:px-6 sm:py-20">
        <h2 className="font-serif-cjk text-[30px] font-black text-forest sm:text-[38px]">{t.title}</h2>
        <div className="flex flex-wrap gap-3">
          <Button href={localizedPath(lang, "/contact")} variant="forest">
            {t.cta1}
          </Button>
          <Button href={localizedPath(lang, "/programs")} variant="white">
            {t.cta2}
          </Button>
        </div>
      </div>
    </section>
  );
}

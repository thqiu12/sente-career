import { Button } from "@/components/site/button";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/paths";

export function EmployerBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.home.employers;
  return (
    <section className="on-dark bg-forest text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-5 py-20 sm:px-6 sm:py-26">
        <div className="flex flex-[1_1_460px] flex-col gap-5">
          <span className="eyebrow text-green">{t.eyebrow}</span>
          <h2 className="font-serif-cjk text-[30px] font-black leading-[1.4] sm:text-[38px]">
            {t.title1}
            <br />
            {t.title2}
          </h2>
          <p className="text-[16px] leading-[1.9] text-on-forest">{t.body}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={localizedPath(lang, "/contact?type=employer")} variant="green">
              {t.cta1}
            </Button>
            <Button href={localizedPath(lang, "/employers")} variant="outline-light">
              {t.cta2}
            </Button>
          </div>
        </div>
        <div className="flex flex-[1_1_400px] flex-col gap-3 border-l-2 border-green py-2 pl-8">
          <h3 className="text-[18px] font-bold">{t.poolTitle}</h3>
          <p className="text-[15px] leading-[1.9] text-on-forest">{t.poolBody}</p>
        </div>
      </div>
    </section>
  );
}

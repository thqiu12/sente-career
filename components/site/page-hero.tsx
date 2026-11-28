import type { ReactNode } from "react";

/** 内页页头：深绿底，eyebrow + 衬线 h1 + 说明，右侧可放装饰或按钮。 */
export function PageHero({
  eyebrow,
  title,
  sub,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark bg-forest text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-10 px-5 py-14 sm:px-6 sm:py-20">
        <div className="flex max-w-[760px] flex-col gap-5">
          <span className="eyebrow flex items-center gap-3 text-green">
            <span aria-hidden className="h-0.5 w-8 bg-green" />
            {eyebrow}
          </span>
          <h1 className="font-serif-cjk text-[34px] font-black leading-[1.3] sm:text-[50px]">{title}</h1>
          {sub ? <p className="text-[17px] leading-[1.9] text-on-forest">{sub}</p> : null}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

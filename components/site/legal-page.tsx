import { COMPANY } from "@/lib/company";

type Section = { h: string; p: string[] };

/** 隐私政策 / 利用规约共用的版式。法务确认前页首显示草案提示。 */
export function LegalPage({
  title,
  draftNote,
  intro,
  sections,
}: {
  title: string;
  draftNote: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <article className="mx-auto flex max-w-[760px] flex-col gap-8 px-5 py-16 sm:px-6">
      <h1 className="font-serif-cjk text-[32px] font-black sm:text-[40px]">{title}</h1>
      {COMPANY.legalReviewed ? null : (
        <p role="note" className="border-l-4 border-green bg-paper px-5 py-3 text-[14px] font-bold">
          {draftNote}
        </p>
      )}
      <p className="text-[16px] leading-[2]">{intro}</p>
      {sections.map((s) => (
        <section key={s.h} className="flex flex-col gap-3">
          <h2 className="text-[19px] font-bold">{s.h}</h2>
          {s.p.map((x, i) => (
            <p key={i} className="text-[15px] leading-[2] text-muted">
              {x}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}

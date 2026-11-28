"use client";

import { useState } from "react";
import type { Stage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import { fmt } from "@/lib/i18n/format";

export type ScheduleView = { gradYear: number; stages: Stage[]; current: number };

type Labels = {
  title: string;
  yearTab: string;
  yearTabs: string;
  disclaimer: string;
  now: string;
  help: string;
};

/** 就活日程：按毕业年份切换。当前阶段在服务端算好传入（current，-1 表示整届已结束）。 */
export function ScheduleTimeline({
  lang,
  years,
  labels,
  eyebrow,
  showHelp = false,
}: {
  lang: Locale;
  years: ScheduleView[];
  labels: Labels;
  eyebrow: string;
  showHelp?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const y = years[idx];
  if (!y) return null;
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <span className="eyebrow text-green-deep">{eyebrow}</span>
          <h2 className="font-serif-cjk text-[30px] font-black sm:text-[40px]">
            {fmt(labels.title, { year: y.gradYear })}
          </h2>
          <p className="text-[14px] text-muted">{labels.disclaimer}</p>
        </div>
        <div role="group" aria-label={labels.yearTabs} className="flex border border-ink font-display text-[14px] font-bold">
          {years.map((yr, i) => (
            <button
              key={yr.gradYear}
              type="button"
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
              className={`min-h-11 px-4 ${i === idx ? "bg-forest text-white" : "bg-white text-ink"}`}
            >
              {fmt(labels.yearTab, { year: yr.gradYear })}
            </button>
          ))}
        </div>
      </div>
      <ol className="grid grid-cols-1 border-t-4 border-ink sm:grid-cols-2 lg:grid-cols-5">
        {y.stages.map((s, i) => {
          const isNow = i === y.current;
          const isLast = i === y.stages.length - 1;
          const tone = isNow ? "on-dark bg-forest text-white" : isLast ? "bg-green" : "";
          return (
            <li
              key={s.from}
              aria-current={isNow ? "step" : undefined}
              className={`flex flex-col gap-2.5 border-b border-r border-line px-5 pb-7 pt-6 ${tone}`}
            >
              <span className={`font-display text-[22px] font-extrabold ${isNow ? "text-green" : ""}`}>
                {s.label[lang]}
              </span>
              <b className="font-serif-cjk text-[18px]">{s.title[lang]}</b>
              <span className={`text-[13px] leading-[1.7] ${isNow ? "text-on-forest" : isLast ? "" : "text-muted"}`}>
                {s.note[lang]}
              </span>
              {showHelp || isNow ? (
                <span className={`text-[13px] font-bold ${isNow ? "text-green" : isLast ? "text-forest" : "text-green-deep"}`}>
                  {labels.help}
                  {s.help[lang]}
                </span>
              ) : null}
              {isNow ? <span className="text-[12px] font-bold text-green">● {labels.now}</span> : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

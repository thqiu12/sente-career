import type { ReactNode } from "react";

/** 区块标题：拉丁 eyebrow + 衬线大标题，右侧可放「查看全部」之类的链接。 */
export function SectionTitle({
  eyebrow,
  title,
  sub,
  action,
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  const eyebrowColor = tone === "dark" ? "text-green" : "text-green-deep";
  const subColor = tone === "dark" ? "text-on-forest" : "text-muted";
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex max-w-[760px] flex-col gap-3">
        <span className={`eyebrow ${eyebrowColor}`}>{eyebrow}</span>
        <Tag
          className={`font-serif-cjk font-black leading-[1.3] ${Tag === "h1" ? "text-[34px] sm:text-[48px]" : "text-[30px] sm:text-[40px]"}`}
        >
          {title}
        </Tag>
        {sub ? <p className={`text-[16px] leading-[1.9] ${subColor}`}>{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}

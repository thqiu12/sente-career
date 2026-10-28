import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/* Deck-style section header: big numeral + label, then the headline.
   Mirrors the PPT dividers ("01 关于先手就职"). */
export function SectionHead({
  n,
  label,
  title,
  sub,
  tone = "light",
  className,
}: {
  n: string;
  label: string;
  title: ReactNode;
  sub?: ReactNode;
  tone?: "light" | "green";
  className?: string;
}) {
  const numColor = tone === "green" ? "text-ink" : "text-green";
  const labelColor = tone === "green" ? "text-ink/70" : "text-ink/55";
  const subColor = tone === "green" ? "text-ink/75" : "text-ink/65";
  return (
    <Reveal className={className}>
      <div className="flex items-end gap-4">
        <span
          aria-hidden
          className={`font-display text-[64px] font-black leading-[0.8] tracking-display sm:text-[84px] ${numColor}`}
        >
          {n}
        </span>
        <span className={`pb-1 text-[15px] font-bold tracking-[0.08em] ${labelColor}`}>
          {label}
        </span>
      </div>
      <h2 className="mt-7 max-w-3xl text-[clamp(2rem,4.4vw,3.3rem)] font-black leading-[1.12] tracking-[0.005em]">
        {title}
      </h2>
      {sub && (
        <p className={`mt-5 max-w-xl text-[16.5px] leading-relaxed ${subColor}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

import { Button } from "./button";
import { CheckerWave } from "./brand";

/* Deck-cover hero: white page, heavy black title, the checker wave
   anchored to the top-right edge. Text paints on first load (LCP-safe);
   the entrance is CSS transform only. */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas pt-16">
      {/* wave anchored to the top-right edge, like the deck cover */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-16 hidden w-[38%] max-w-[540px] lg:block"
      >
        <CheckerWave className="rise ml-auto h-auto w-full" lanes={3} />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1240px] flex-col px-5 pb-10 pt-14 sm:px-8 lg:pb-12 lg:pt-24">
        <div className="max-w-[660px]">
          <p
            className="rise text-[14px] font-bold tracking-[0.12em] text-ink/55"
            style={{ animationDelay: "0ms" }}
          >
            面向在日 · 赴日中国学生的日本就职生涯规划
          </p>

          <h1
            className="rise mt-7 text-[clamp(3.1rem,8.2vw,6.2rem)] font-black leading-[1.08] tracking-[0.01em]"
            style={{ animationDelay: "60ms" }}
          >
            先手就职,
            <br />
            <span className="mark-green">赢在起点</span>
          </h1>

          <p
            className="rise mt-8 max-w-[520px] text-[17.5px] leading-[1.8] text-ink/70"
            style={{ animationDelay: "140ms" }}
          >
            别人毕业前才开始冲刺,你提前一到两年落子。
            把“看不懂规则、被流程推着走”的焦虑,换成确定的掌控感。
          </p>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "210ms" }}
          >
            <Button href="#contact" variant="primary" className="px-7">
              加微信咨询
            </Button>
            <Button href="#programs" variant="ghost-light">
              看课程体系
            </Button>
          </div>
        </div>

        {/* mobile / tablet wave */}
        <div aria-hidden className="mt-14 lg:hidden">
          <CheckerWave className="ml-auto h-auto w-[86%] max-w-[440px]" lanes={3} />
        </div>

        {/* deck-cover footer row */}
        <div className="mt-auto flex flex-col gap-2 border-t border-ink/10 pt-6 text-[13.5px] sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <span className="font-bold text-ink/55">
            知日教育集团出品 · 专精咨询公司 / 事业会社领域
          </span>
          <span className="font-display text-[15px] font-extrabold tracking-[0.04em] text-green-deep">
            先手就职 赢在起点
          </span>
        </div>
      </div>
    </section>
  );
}

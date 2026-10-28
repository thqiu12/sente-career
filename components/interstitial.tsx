import { Reveal } from "./reveal";
import { CheckerWave } from "./brand";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

/* Full-bleed green band — the deck's green panel with the white checker. */
export function Interstitial() {
  return (
    <section className="relative overflow-hidden bg-green text-ink">
      <CheckerWave
        className="pointer-events-none absolute -right-6 top-1/2 hidden h-[160%] w-auto -translate-y-1/2 lg:block"
        color="var(--color-canvas)"
        lanes={5}
      />
      <div className="relative mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="mb-6 text-[14px] font-black tracking-[0.1em] text-ink/65">
            先手就職 · CAREER IS LIMITLESS
          </p>
          <h2 className="max-w-[640px] text-[clamp(2rem,4.8vw,3.6rem)] font-black leading-[1.15]">
            在日本就职这盘棋,
            <br />
            落子越早,赢面越大。
          </h2>
          <a
            href="#contact"
            className="mt-9 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-canvas transition-colors hover:bg-ink-soft"
          >
            现在,落下你的第一手
            <ArrowRight size={17} weight="bold" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

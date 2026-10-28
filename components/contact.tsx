import { Reveal } from "./reveal";
import { CheckerWave, Stone } from "./brand";
import { QrCode } from "@phosphor-icons/react/dist/ssr";

/* Closing CTA — the deck's 目录 composition: one big rounded green panel
   with a white rounded card inside. */
export function Contact() {
  return (
    <section id="contact" className="bg-canvas">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <div className="relative grid items-center gap-12 overflow-hidden rounded-[var(--radius-panel)] bg-green px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-16 lg:py-20">
            <CheckerWave
              className="pointer-events-none absolute -bottom-28 -right-24 h-[460px] w-auto opacity-35"
              color="var(--color-canvas)"
              lanes={4}
            />

            <div className="relative">
              <p className="text-[14px] font-black tracking-[0.1em] text-ink/65">
                CAREER IS LIMITLESS
              </p>
              <h2 className="mt-6 text-[clamp(2.3rem,5vw,3.8rem)] font-black leading-[1.1]">
                现在,
                <br />
                落下你的第一手。
              </h2>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-ink/75">
                先来一次免费方向诊断,把年级、目标行业和时间线聊清楚。
                扫码加顾问微信,越早开始,先手越大。
              </p>
              <p className="mt-9 text-[13.5px] font-bold text-ink/60">
                知日教育集团出品 · 专精咨询公司 / 事业会社领域
              </p>
            </div>

            {/* WeChat QR card */}
            <div className="relative mx-auto w-full max-w-sm rounded-[var(--radius-panel)] bg-canvas p-8 text-ink shadow-[0_24px_60px_-30px_rgba(17,18,20,0.45)]">
              <div className="flex items-center gap-3">
                <Stone variant="green" className="h-7 w-7" />
                <p className="text-[16px] font-black">微信扫码 · 加顾问咨询</p>
              </div>

              {/*
                TODO 替换:把顾问微信二维码图片放到 /public/wechat-qr.png,
                然后用 <Image src="/wechat-qr.png" .../> 替换下面这个占位框。
              */}
              <div className="mt-6 flex aspect-square w-full items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-ink/15 bg-paper">
                <div className="flex flex-col items-center gap-3 text-ink/35">
                  <QrCode size={64} weight="thin" />
                  <span className="text-[13px] font-semibold tracking-[0.04em]">
                    微信二维码占位 · 待替换
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5 text-[14px]">
                <span className="text-ink/55">微信号</span>
                <span className="font-bold tracking-[0.04em] text-ink/80">待填写</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

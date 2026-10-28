import { existsSync } from "node:fs";
import { join } from "node:path";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";
import { CheckerWave, SenteMark } from "./brand";

/*
  01 关于先手就职 — the deck's divider page: copy on white, then a
  green-duotone photo strip beside a green block with the white checker.
  Photo: drop a documentary shot at /public/about.jpg (job hunt, interview,
  campus). It's multiplied onto green => highlights green, shadows black,
  exactly the deck's duotone. Without it the strip shows the SENTE mark.
*/
export function Positioning() {
  // static page => resolved at build; no request (and no 404) without a photo
  const hasPhoto = existsSync(join(process.cwd(), "public", "about.jpg"));
  return (
    <section id="about" className="bg-canvas">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:py-32">
        <div>
          <SectionHead
            n="01"
            label="关于先手就职"
            title={
              <>
                一个名字,装下你
                <br />
                <span className="mark-green">唯一抄不走的壁垒</span>。
              </>
            }
          />

          <Reveal delay={0.08}>
            <div className="mt-10 space-y-5 text-[16.5px] leading-[1.9] text-ink/75">
              <p>
                市面上的日本就职产品高度同质化,清一色是“毕业前三到六个月帮你改简历、教面试”的速成班。它们的玩法,谁都能抄。
              </p>
              <p>
                「先手」把唯一难被复制的能力写进了名字:
                <strong className="font-black text-ink">
                  从私塾、语言学校阶段就启动就职布局,提前一到两年落子。
                </strong>
                这是速成班结构上学不来的。
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <blockquote className="mt-10 rounded-[var(--radius-card)] bg-green-soft px-7 py-7 text-[clamp(1.2rem,2.2vw,1.55rem)] font-black leading-[1.5] sm:px-9">
              别人帮你赶末班车,
              <br className="sm:hidden" />
              我们让你提前两年坐进头等舱。
            </blockquote>
          </Reveal>
        </div>

        {/* deck divider visual */}
        <Reveal delay={0.1}>
          <div className="grid h-full min-h-[420px] grid-cols-[0.82fr_1fr] overflow-hidden rounded-[var(--radius-panel)]">
            <div className="relative bg-green">
              <SenteMark
                className="absolute bottom-8 left-1/2 h-14 w-auto -translate-x-1/2"
                color="var(--color-ink)"
              />
              {hasPhoto && (
                <div
                  aria-hidden
                  className="absolute inset-0 bg-cover bg-center grayscale mix-blend-multiply"
                  style={{ backgroundImage: "url('/about.jpg')" }}
                />
              )}
            </div>
            <div className="relative overflow-hidden bg-green">
              <div className="absolute inset-y-0 left-0 w-px bg-canvas/70" aria-hidden />
              <CheckerWave
                className="absolute -right-6 top-1/2 h-[118%] w-auto -translate-y-1/2"
                color="var(--color-canvas)"
                lanes={4}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

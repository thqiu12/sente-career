import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

/*
  实绩 / 社会证明区块。
  ⚠️ 下面的数字、案例均为占位示例,上线前必须替换为真实数据,
     否则不要发布(虚假实绩有品牌与合规风险)。
*/

// TODO 替换为真实统计
const stats = [
  { num: "200", suffix: "+", label: "累计辅导学员" },
  { num: "85", suffix: "%", label: "进入目标行业" },
  { num: "60", suffix: "+", label: "覆盖目标企业" },
];

// 学员主攻赛道(框架可保留,具体可调整)
const tracks = [
  "综合咨询 / Big4",
  "综合商社",
  "外资 / 日系金融",
  "外资メーカー",
  "日系大手企画",
  "IT / 战略",
];

// TODO 替换为真实(脱敏)案例
const cases = [
  {
    who: "T 同学 · 文系修士",
    start: "提前 18 个月启动",
    result: "综合商社 内定",
  },
  {
    who: "L 同学 · 理工本科",
    start: "大三启动 L2",
    result: "外资メーカー 内定",
  },
  {
    who: "W 同学 · 语言学校",
    start: "赴日即布局",
    result: "Big4 咨询 内定",
  },
];

export function Proof() {
  return (
    <section id="proof" className="bg-canvas">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHead
          n="04"
          label="学员实绩"
          title={
            <>
              权威不靠说,
              <span className="mark-green">靠落子的结果</span>。
            </>
          }
          sub="我们用真实案例和数据建立信任,而不是口号。"
        />

        {/* stats */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="rounded-[var(--radius-panel)] bg-paper px-8 py-9">
                <p className="font-display text-[clamp(3rem,6vw,4.4rem)] font-black leading-none tracking-display text-ink">
                  {s.num}
                  <span className="text-green">{s.suffix}</span>
                </p>
                <p className="mt-4 text-[15px] font-bold text-ink/60">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* tracks */}
        <Reveal delay={0.08}>
          <div className="mt-4 rounded-[var(--radius-panel)] bg-green px-8 py-8 sm:px-10">
            <p className="mb-5 text-[14px] font-black tracking-[0.08em] text-ink/70">
              学员主攻赛道
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {tracks.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-canvas px-4 py-2 text-[14.5px] font-bold text-ink"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* case cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.who} delay={0.05 * i}>
              <article className="flex h-full flex-col rounded-[var(--radius-panel)] border border-ink/10 bg-canvas p-8">
                <p className="text-[16px] font-black text-ink">{c.who}</p>
                <p className="mt-2 text-[14px] text-ink/55">{c.start}</p>
                <div className="mt-6 flex items-center gap-2.5 border-t border-ink/10 pt-5">
                  <span className="h-3 w-3 rounded-full bg-green" />
                  <span className="text-[16px] font-black text-ink">{c.result}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <p className="mt-6 text-[13px] text-ink/45">
            以上为示例,实际实绩数据以咨询时提供为准。
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { Reveal } from "./reveal";
import { Button } from "./button";
import { SectionHead } from "./section-head";

/* 2026-12-19 起只卖这两种课程和单项加购，课程由知日株式会社提供并收费；旧 L1–L3 已停售。
   课程里不放岗位推荐、实习匹配（职业安定法第32条の3）。 */
const tiers = [
  {
    name: "基础录播课",
    forWhom: "刚开始准备,想先弄懂流程",
    price: "19,800",
    items: ["录播课全部 8 个主题", "按自己的时间看"],
    validity: "可看 1 年",
    featured: false,
  },
  {
    name: "实战套餐",
    forWhom: "马上要投 ES、要面试",
    price: "98,000",
    items: [
      "录播课全部 8 个主题",
      "方向面谈 2 次(1 对 1,60 分钟)",
      "ES 添削 5 家公司",
      "模拟面试 3 次(1 对 1,附书面反馈)",
      "GD 小组练习 2 次",
    ],
    validity: "录播 1 年,辅导 6 个月",
    featured: true,
  },
];

const topics = [
  "日本就活的日程和选考流程",
  "自我分析和职业方向",
  "行业研究、企业研究的方法",
  "履历书和 ES 怎么写",
  "SPI、玉手箱等笔试入门",
  "面试常见问题和商务日语",
  "GD(小组讨论)怎么参加",
  "用 AI 准备就活",
];

const addOns = [
  ["模拟面试 1 次", "9,900 日元"],
  ["方向面谈 1 次", "9,900 日元"],
  ["ES 添削 1 家公司", "5,500 日元"],
  ["GD 小组练习 1 次", "5,500 日元"],
];

export function Programs() {
  return (
    <section id="programs" className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHead
          n="05"
          label="课程与价格"
          title={
            <>
              基础看录播,
              <br />
              <span className="mark-green">实战一对一</span>。
            </>
          }
          sub="先用录播弄懂日本就活的流程和方法;要写 ES、要面试的时候,再请老师一对一辅导。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article
                className={`flex h-full flex-col rounded-[var(--radius-panel)] p-8 text-ink sm:p-9 ${
                  t.featured ? "bg-green" : "bg-canvas"
                }`}
              >
                <h3 className="text-[30px] font-black">{t.name}</h3>
                <p className="mt-1 text-[15px] text-ink/75">{t.forWhom}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-[44px] font-black leading-none tabular-nums">
                    {t.price}
                  </span>
                  <span className="text-[14px] font-bold">日元(含税)</span>
                </p>
                <ul className="mt-6 space-y-2 text-[15.5px] leading-relaxed">
                  {t.items.map((x) => (
                    <li key={x} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className={`mt-[0.5em] h-2.5 w-2.5 shrink-0 rounded-full ${
                          t.featured ? "bg-ink" : "bg-green"
                        }`}
                      />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <p className="border-t border-ink/15 pt-5 text-[14px] font-bold">
                    {t.validity}
                  </p>
                  <Button
                    href="#contact"
                    variant={t.featured ? "primary" : "ghost-light"}
                    className="mt-6 w-full"
                  >
                    咨询课程
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mt-6 grid gap-10 rounded-[var(--radius-card)] bg-canvas p-7 sm:p-9 lg:grid-cols-2">
            <div>
              <h3 className="text-[18px] font-black">录播课的 8 个主题</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed">
                {topics.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-[18px] font-black">单项加购(含税)</h3>
              <dl className="mt-2 text-[15px]">
                {addOns.map(([name, price]) => (
                  <div
                    key={name}
                    className="flex justify-between gap-4 border-b border-ink/10 py-3"
                  >
                    <dt>{name}</dt>
                    <dd className="font-bold tabular-nums">{price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-[14px] leading-relaxed text-ink/75">
          课程由知日株式会社提供并收费。录播课正在制作,开课时间请向顾问确认。退款和中途解约的条件,以申请书面为准。课程不包含岗位推荐或内推,也不保证内定。
        </p>
      </div>
    </section>
  );
}

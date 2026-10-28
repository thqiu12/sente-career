import { Reveal } from "./reveal";
import { Button } from "./button";
import { SectionHead } from "./section-head";
import {
  Compass,
  MapTrifold,
  ArrowUpRight,
} from "@phosphor-icons/react/dist/ssr";

const paths = [
  {
    tag: "A",
    Icon: Compass,
    title: "已在日本的中国留学生",
    who: "本科大二、大三 / 修士 研一、研二,人已经在日本",
    pain: [
      "N1 在手,却不会日企面试与邮件里的“工作语言”",
      "看不懂选考节奏,等回过神,早期窗口已经关了",
      "简历上缺一段拿得出手的长期实习",
    ],
    help: [
      "提前 1-2 年锁定目标行业与企业地图",
      "商务日语 + ES + 面试,系统化闭环训练",
      "3-6 个月长期实习匹配,补齐最大短板",
    ],
    cta: "我已在日本,聊聊布局",
  },
  {
    tag: "B",
    Icon: MapTrifold,
    title: "计划赴日就职的中国学生",
    who: "国内准备赴日留学,或刚刚抵达日本",
    pain: [
      "把“留学”和“就职”当成两件事,等毕业才想起就职",
      "选校、选专业时,完全没考虑过目标行业",
      "信息差最大的阶段,却最没人带",
    ],
    help: [
      "在留学决策期就植入职业规划",
      "选校选专业对齐目标行业与赛道",
      "入学即启动布局,留学全程都是就职的铺垫",
    ],
    cta: "我要赴日,提前规划",
  },
];

export function TwoPaths() {
  return (
    <section id="paths" className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHead
          n="02"
          label="适合谁"
          title={
            <>
              两类人,<span className="mark-green">同一步先手</span>。
            </>
          }
          sub="无论你已经在日本,还是刚动了赴日的念头,真正的差距从“什么时候开始布局”就拉开了。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.tag} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-[var(--radius-panel)] bg-canvas p-7 shadow-[0_1px_0_rgba(17,18,20,0.04)] sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green text-ink">
                    <p.Icon size={26} weight="bold" />
                  </span>
                  <span
                    aria-hidden
                    className="font-display text-[56px] font-black leading-none tracking-display text-green-soft"
                  >
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-7 text-[26px] font-black leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] text-ink/60">{p.who}</p>

                <div className="mt-8">
                  <p className="mb-3 text-[13px] font-black tracking-[0.08em] text-ink/45">
                    你的处境
                  </p>
                  <ul className="space-y-3">
                    {p.pain.map((t) => (
                      <li
                        key={t}
                        className="flex gap-3 text-[15.5px] leading-snug text-ink/75"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/25" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex-1 rounded-[var(--radius-card)] bg-green-soft p-6">
                  <p className="mb-3 flex items-center gap-2 text-[13px] font-black tracking-[0.08em] text-green-deep">
                    先手怎么帮你
                    <ArrowUpRight size={15} weight="bold" />
                  </p>
                  <ul className="space-y-3">
                    {p.help.map((t) => (
                      <li
                        key={t}
                        className="flex gap-3 text-[15.5px] font-bold leading-snug text-ink"
                      >
                        <span className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full bg-green" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button href="#contact" variant="primary" className="mt-7 w-full">
                  {p.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-[var(--radius-card)] bg-canvas px-7 py-6 sm:flex-row sm:items-center">
            <p className="text-[15.5px] text-ink/75">
              <span className="font-black text-ink">已经毕业、想转职跳槽?</span>{" "}
              先手同样为职场再落子的你保留位置。
            </p>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-black text-green-deep hover:underline"
            >
              聊聊我的情况
              <ArrowUpRight size={15} weight="bold" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

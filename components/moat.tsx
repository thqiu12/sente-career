import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";
import { CheckerWave } from "./brand";
import { Check, X } from "@phosphor-icons/react/dist/ssr";

const usps = [
  {
    n: "01",
    title: "全链路",
    them: "只服务毕业前 3-6 个月",
    us: "升学 + 就业全链路打通,从私塾、语校阶段即启动。这就是“先手”。",
  },
  {
    n: "02",
    title: "商务日语",
    them: "只教简历与面试技巧",
    us: "覆盖日企邮件、会议、面试真实场景,解决“过了 N1 却不会工作”。",
  },
  {
    n: "03",
    title: "长期实习",
    them: "没有真实资源,或仅短期参观",
    us: "提供 3-6 个月长期实习与官方证明,补齐留学生最大的简历短板。",
  },
  {
    n: "04",
    title: "咨询专精",
    them: "泛泛而谈各行业",
    us: "咨询 Case、事业会社企画专项体系训练,锁定高溢价高难度岗位。",
  },
];

/* 03 — full green deck panel with white rounded cards */
export function Moat() {
  return (
    <section id="moat" className="relative overflow-hidden bg-green">
      <CheckerWave
        className="pointer-events-none absolute -right-16 -top-10 hidden h-[520px] w-auto opacity-[0.22] lg:block"
        color="var(--color-canvas)"
        lanes={4}
      />
      <div className="relative mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <SectionHead
          tone="green"
          n="03"
          label="为什么是先手"
          title={
            <>
              四件事,
              <br className="sm:hidden" />
              速成班抄不动。
            </>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {usps.map((u, i) => (
            <Reveal key={u.n} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-[var(--radius-panel)] bg-canvas p-7 sm:p-9">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[44px] font-black leading-none tracking-display text-green">
                    {u.n}
                  </span>
                  <h3 className="text-[24px] font-black">{u.title}</h3>
                </div>

                <p className="mt-6 flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/45">
                  <X size={16} weight="bold" className="mt-1 shrink-0" />
                  <span>
                    <span className="mr-1.5 font-bold">市面速成班</span>
                    {u.them}
                  </span>
                </p>
                <p className="mt-3 flex flex-1 items-start gap-2.5 rounded-[var(--radius-card)] bg-green-soft px-4 py-4 text-[15.5px] font-bold leading-relaxed text-ink">
                  <Check size={17} weight="bold" className="mt-1 shrink-0 text-green-deep" />
                  {u.us}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

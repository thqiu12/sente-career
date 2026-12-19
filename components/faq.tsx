import { Reveal } from "./reveal";
import { Plus } from "@phosphor-icons/react/dist/ssr";

const faqs = [
  {
    q: "需要 N1 在手才能开始吗?",
    a: "不需要,上课没有日语门槛。录播课里有面试和商务日语的内容,但应聘时企业多以 N2、N1 为参考。",
  },
  {
    q: "现在大几开始比较合适?",
    a: "越早越好。本科大二、大三,修士研一、研二都可以先来免费咨询。先手的价值,就在于比别人早一到两年落子。",
  },
  {
    q: "我还在国内、准备赴日,能开始吗?",
    a: "可以。留学决策期就能植入职业规划,选校、选专业即对齐目标行业,让留学全程都成为就职的铺垫。",
  },
  {
    q: "课程是线上还是线下?",
    a: "基础内容是录播,随时可以看。一对一辅导以线上为主,能不能线下进行,请在咨询时确认。", // TODO 按实际授课形式确认
  },
  {
    q: "两种课程怎么选?",
    a: "刚开始准备,选基础录播课(19,800 日元);马上要投 ES、要面试,选实战套餐(98,000 日元)。也可以先上录播课,之后再按次加购辅导。",
  },
  {
    q: "能保证拿到 offer 吗?",
    a: "我们不做“包过”“保 offer”的承诺。先手交付的是系统化的布局与训练,把你拿下内定的概率最大化。",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative bg-paper">
      <div className="relative mx-auto max-w-[860px] px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <h2 className="text-[clamp(2rem,4.4vw,3.3rem)] font-black leading-[1.12]">
            落子之前,
            <br className="sm:hidden" />
            <span className="mark-green">先把疑问问清楚</span>。
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 0.04, 0.2)}>
              <details className="group rounded-[var(--radius-card)] bg-canvas px-6 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-bold text-ink">
                  {f.q}
                  <Plus
                    size={20}
                    weight="bold"
                    className="shrink-0 text-green-deep transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-[68ch] pb-6 text-[15.5px] leading-[1.8] text-ink/70">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <p className="mt-10 text-[15.5px] text-ink/70">
            还有其他问题?
            <a
              href="#contact"
              className="ml-1 font-bold text-green-deep hover:underline"
            >
              加微信直接问顾问
            </a>
            。
          </p>
        </Reveal>
      </div>
    </section>
  );
}

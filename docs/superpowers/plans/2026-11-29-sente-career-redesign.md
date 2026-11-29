# 先手就职官网改版（一期）实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把现有的单页中文辅导站，改版成 spec 定的 I 方向中日双语多页官网（辅导 + 人材紹介），并为二期平台留好数据和路由接口。

**Architecture:**
- **路由**：Next 16 App Router，所有页面放在 `app/[lang]/` 下。`proxy.ts` 把没带语言前缀的路径按 `Accept-Language` 重定向。
- **文案**：放在类型化字典 `dictionaries/{zh,ja}.ts`，用 TypeScript 保证两种语言的键一致。
- **内容数据**：放在 `content/*.json`。页面只通过 `lib/content/*` 取数，二期把这一层换成接数据库。
- **空数据**：没有真实数据的模块，数据为空时整块不渲染。

**Tech Stack:** Next.js 16.2 · React 19 · TypeScript · Tailwind v4 · motion · Phosphor Icons · Vitest（新增，只测纯逻辑）

**Spec:** `docs/superpowers/specs/2026-11-29-sente-career-redesign-design.md`
**视觉真源:** 画布 I 版 <https://claude.ai/artifact/JnqajhAYJVsz2NzFHiayNb#artboard-I-Final>

> 说明：纯逻辑（i18n、路径、内容查询、上线检查）在计划里给出完整代码并配单测。页面 JSX 以 I 版 mock 为准，计划里写结构、组件接口和关键样式，不逐行重复 mock 的标记。

---

## 文件结构

```
proxy.ts                         语言重定向
lib/i18n/config.ts               locales / hasLocale / negotiate / JA_REVIEWED
lib/i18n/paths.ts                localizedPath / swapLocale
lib/i18n/dictionaries.ts         getDictionary（server-only）
dictionaries/zh.ts               中文字典（定义 Dictionary 类型）
dictionaries/ja.ts               日文字典（: Dictionary，缺键编译报错）
lib/company.ts                   运营主体、許可番号、联系方式（null = 未提供）
lib/launch-check.ts              列出上线阻塞项（纯函数，单测）
lib/content/types.ts             Job / Consultant / Industry / ScheduleYear / Insight
lib/content/jobs.ts              listJobs(filter) / getJob / jobFacets
lib/content/consultants.ts       listConsultants / byIndustry
lib/content/industries.ts        listIndustries / industryStats
lib/content/schedule.ts          getSchedule(year) / currentStageIndex(stages, now)
lib/content/insights.ts          listInsights(lang) / getInsight
content/industries.json          8 个行业（真实，可直接上）
content/jobs/                    空目录 + .gitkeep（运营填）
content/consultants/             空目录 + .gitkeep
content/schedule/2028.json       一般就活日程（公开常识，可直接上）
content/schedule/2029.json
content/insights/                空目录 + .gitkeep
app/[lang]/layout.tsx            html lang、字体、TopBar/Header/Footer、generateStaticParams
app/[lang]/page.tsx              首页
app/[lang]/programs/page.tsx     辅导课程
app/[lang]/jobs/page.tsx         精选岗位（searchParams 过滤）
app/[lang]/jobs/[id]/page.tsx
app/[lang]/consultants/page.tsx
app/[lang]/schedule/page.tsx
app/[lang]/insights/page.tsx
app/[lang]/insights/[slug]/page.tsx
app/[lang]/employers/page.tsx
app/[lang]/about/page.tsx
app/[lang]/contact/page.tsx
app/[lang]/disclosure/page.tsx
app/[lang]/privacy/page.tsx
app/[lang]/terms/page.tsx
app/[lang]/not-found.tsx
app/sitemap.ts / app/robots.ts   改为双语
lib/seo.ts                       pageMetadata(lang, path, title, desc) 统一 hreflang / noindex
components/site/                 top-bar / header / lang-switcher / mobile-menu / footer / section-title / button / empty-state
components/home/                 hero-search / logo-strip / three-ways / industry-grid / schedule-timeline / consultant-grid / employer-band / insights-list / closing-cta
components/programs/             tiers / compare-table / two-paths / moat（由旧组件迁移）
components/brand.tsx             保留（SenteMark/SenteLockup/CheckerWave/Stone）
删除：app/page.tsx、app/layout.tsx 及首页旧分区组件（hero/positioning/proof/toolkit/interstitial/why/contact/faq/process/nav/footer/section-head/button/two-paths/moat/programs 迁移后删除）
```

---

### Task 1：加 Vitest

**Files:** Modify `package.json`；Create `vitest.config.ts`

- [ ] `npm i -D vitest@^3`
- [ ] `vitest.config.ts`：

```ts
import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  test: { include: ["**/*.test.ts"], exclude: ["node_modules/**", ".next/**"] },
});
```

- [ ] `package.json` scripts 加 `"test": "vitest run"`、`"typecheck": "tsc --noEmit"`
- [ ] Run `npm test` → "No test files found"（退出码 1 可接受，下一任务就有测试）
- [ ] Commit `chore: 加 vitest`

### Task 2：i18n 配置与语言协商

**Files:** Create `lib/i18n/config.ts`、`lib/i18n/config.test.ts`

- [ ] 先写测试：

```ts
import { describe, expect, it } from "vitest";
import { hasLocale, negotiateLocale } from "./config";

describe("hasLocale", () => {
  it("只认 zh / ja", () => {
    expect(hasLocale("zh")).toBe(true);
    expect(hasLocale("ja")).toBe(true);
    expect(hasLocale("en")).toBe(false);
    expect(hasLocale("zh-CN")).toBe(false);
  });
});

describe("negotiateLocale", () => {
  it("没有头 → 默认 zh", () => expect(negotiateLocale(null)).toBe("zh"));
  it("日文浏览器 → ja", () => expect(negotiateLocale("ja-JP,ja;q=0.9,en;q=0.8")).toBe("ja"));
  it("中文浏览器 → zh", () => expect(negotiateLocale("zh-CN,zh;q=0.9")).toBe("zh"));
  it("繁体也归 zh", () => expect(negotiateLocale("zh-TW")).toBe("zh"));
  it("按 q 值排序", () => expect(negotiateLocale("en;q=1,ja;q=0.5,zh;q=0.8")).toBe("zh"));
  it("都不支持 → zh", () => expect(negotiateLocale("en-US,fr;q=0.5")).toBe("zh"));
});
```

- [ ] Run `npx vitest run lib/i18n` → FAIL（模块不存在）
- [ ] 实现：

```ts
export const locales = ["zh", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

/** 日文文案未经母语审校前为 false：ja 页面 noindex、不进 sitemap / hreflang。 */
export const JA_REVIEWED = false;

export const isIndexable = (l: Locale) => l === "zh" || JA_REVIEWED;

export function hasLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { base: tag.trim().toLowerCase().split("-")[0], q: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter((x) => x.base && !Number.isNaN(x.q))
    .sort((a, b) => b.q - a.q);
  for (const { base } of ranked) if (hasLocale(base)) return base;
  return defaultLocale;
}
```

- [ ] Run → PASS；Commit `feat(i18n): 语言配置与协商`

### Task 3：本地化路径工具

**Files:** Create `lib/i18n/paths.ts`、`lib/i18n/paths.test.ts`

- [ ] 测试：

```ts
import { describe, expect, it } from "vitest";
import { localizedPath, swapLocale, stripLocale } from "./paths";

describe("paths", () => {
  it("localizedPath 拼前缀", () => {
    expect(localizedPath("zh", "/")).toBe("/zh");
    expect(localizedPath("ja", "/jobs")).toBe("/ja/jobs");
    expect(localizedPath("ja", "jobs?x=1")).toBe("/ja/jobs?x=1");
  });
  it("stripLocale 去前缀", () => {
    expect(stripLocale("/zh/jobs/a1")).toBe("/jobs/a1");
    expect(stripLocale("/ja")).toBe("/");
    expect(stripLocale("/jobs")).toBe("/jobs");
  });
  it("swapLocale 停在同一页", () => {
    expect(swapLocale("/zh/jobs/a1", "ja")).toBe("/ja/jobs/a1");
    expect(swapLocale("/ja", "zh")).toBe("/zh");
  });
});
```

- [ ] 实现：

```ts
import { hasLocale, type Locale } from "./config";

export function localizedPath(lang: Locale, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return p === "/" ? `/${lang}` : `/${lang}${p}`;
}

export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && hasLocale(first)) return rest.length ? `/${rest.join("/")}` : "/";
  return pathname || "/";
}

export function swapLocale(pathname: string, to: Locale): string {
  return localizedPath(to, stripLocale(pathname));
}
```

- [ ] PASS；Commit `feat(i18n): 路径工具`

### Task 4：proxy 重定向

**Files:** Create `proxy.ts`

- [ ] 实现（按 `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`）：

```ts
import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, negotiateLocale } from "@/lib/i18n/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;
  const lang = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // 跳过 Next 内部、元数据文件和带扩展名的静态资源
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|opengraph-image|icon|favicon.ico|.*\\..*).*)"],
};
```

- [ ] 在 Task 8 的 build 之后手测：`curl -sI -H 'Accept-Language: ja' localhost:3000/` → `location: /ja`
- [ ] Commit `feat(i18n): proxy 语言重定向`

### Task 5：字典骨架与 getDictionary

**Files:** Create `dictionaries/zh.ts`、`dictionaries/ja.ts`、`lib/i18n/dictionaries.ts`

- [ ] `dictionaries/zh.ts` 导出 `const zh = {...}` 和 `export type Dictionary = typeof zh`（字面量用宽化的 string，不用 `as const`）
- [ ] `dictionaries/ja.ts`：`import type { Dictionary } from "./zh"; const ja: Dictionary = {...}`，缺键或类型不一致时 `tsc` 报错，这就是两种语言一致性的保证
- [ ] 顶层分区：`meta`、`nav`、`common`、`home`、`programs`、`jobs`、`consultants`、`schedule`、`insights`、`employers`、`about`、`contact`、`disclosure`、`privacy`、`terms`、`footer`、`notFound`
- [ ] 文案来源：`programs` / `about` 从旧组件原样迁移（programs.tsx、two-paths.tsx、moat.tsx、process.tsx、faq.tsx、positioning.tsx、why.tsx）；首页等新文案取自 I 版 mock，并按 spec 第 3、4 节调整（不出现「登录」，「免费注册」改为「免费咨询」，「企业邀约」标二期开放）
- [ ] 日文由我翻译。语气：です・ます体，企业向页面用较正式的敬语
- [ ] `lib/i18n/dictionaries.ts`：

```ts
import "server-only";
import type { Locale } from "./config";

const loaders = {
  zh: () => import("@/dictionaries/zh").then((m) => m.zh),
  ja: () => import("@/dictionaries/ja").then((m) => m.ja),
};
export const getDictionary = (lang: Locale) => loaders[lang]();
```

- [ ] `npm i server-only`；`npm run typecheck` 通过
- [ ] Commit `feat(i18n): 中日字典`

### Task 6：运营主体配置与上线检查

**Files:** Create `lib/company.ts`、`lib/launch-check.ts`、`lib/launch-check.test.ts`

- [ ] `lib/company.ts`：

```ts
/** 运营主体信息。null = 用户尚未提供，页面不渲染该项，并计入上线阻塞。 */
export const COMPANY = {
  operator: { zh: "CCC株式会社", ja: "CCC株式会社" },
  parentBrand: { zh: "知日教育集团出品", ja: "知日教育グループ" },
  licenseNo: null as string | null,          // 有料職業紹介 許可番号
  address: null as { zh: string; ja: string } | null,
  representative: null as { zh: string; ja: string } | null,
  founded: null as string | null,
  wechatId: null as string | null,
  wechatQr: null as string | null,           // /public 下的路径
  lineId: null as string | null,
  lineQr: null as string | null,
  disclosure: null as null | {
    feeNote: { zh: string; ja: string };
    refundNote: { zh: string; ja: string };
    placements: { fiscalYear: string; total: number; indefinite: number; leftWithin6m: number }[];
  },
};
```

- [ ] 测试：

```ts
import { describe, expect, it } from "vitest";
import { launchBlockers } from "./launch-check";

const base = { licenseNo: "13-ユ-000000", wechatQr: "/wechat-qr.png", lineQr: null, disclosure: { placements: [{}] } };

describe("launchBlockers", () => {
  it("齐全时为空", () => expect(launchBlockers(base as never, true)).toEqual([]));
  it("缺許可番号", () => expect(launchBlockers({ ...base, licenseNo: null } as never, true)).toContain("有料職業紹介 許可番号"));
  it("没有任何咨询渠道", () =>
    expect(launchBlockers({ ...base, wechatQr: null } as never, true)).toContain("微信或 LINE 二维码"));
  it("缺法定公开数据", () => expect(launchBlockers({ ...base, disclosure: null } as never, true)).toContain("職業紹介事業 情報提供数据"));
  it("日文未审校只提示，不阻塞", () => expect(launchBlockers(base as never, false)).toEqual([]));
});
```

- [ ] 实现：

```ts
import type { COMPANY } from "./company";

export function launchBlockers(c: typeof COMPANY, _jaReviewed: boolean): string[] {
  const out: string[] = [];
  if (!c.licenseNo) out.push("有料職業紹介 許可番号");
  if (!c.wechatQr && !c.lineQr) out.push("微信或 LINE 二维码");
  if (!c.disclosure || c.disclosure.placements.length === 0) out.push("職業紹介事業 情報提供数据");
  return out;
}
```

- [ ] 新增 `scripts/launch-check.ts`：打印阻塞项，有阻塞时退出码 1；`package.json` 加 `"launch-check": "npx tsx scripts/launch-check.ts"`（若 tsx 需要新装，就改成 vitest 内的一个 `it.skip` 报告，避免新依赖）
- [ ] PASS；Commit `feat: 运营主体配置与上线检查`

### Task 7：内容层

**Files:** Create `lib/content/{types,jobs,consultants,industries,schedule,insights}.ts`、对应 `*.test.ts`、`content/industries.json`、`content/schedule/{2028,2029}.json`，以及 `content/{jobs,consultants,insights}/.gitkeep`

- [ ] `types.ts`：

```ts
export type L10n = { zh: string; ja: string };
export type Job = {
  id: string; title: L10n; company: L10n; industry: string; jobType: string;
  location: L10n; salaryNote: L10n | null; tags: L10n[]; visaSupport: boolean;
  recommended: boolean; status: "open" | "closed"; updatedAt: string; description: L10n;
};
export type Consultant = { id: string; name: L10n; industry: string; title: L10n; bio: L10n; photo: string | null; published: boolean };
export type Industry = { key: string; name: L10n; roles: L10n; icon: string };
export type Stage = { from: string; to: string; label: L10n; title: L10n; note: L10n }; // from/to = "YYYY-MM"
export type ScheduleYear = { gradYear: number; stages: Stage[] };
export type Insight = { slug: string; lang: "zh" | "ja"; kind: "report" | "guide" | "hr"; title: string; summary: string; date: string; body: string[]; download?: string };
```

- [ ] 读取方式：`jobs.ts` 等用 `fs.readdirSync(path.join(process.cwd(), "content/jobs"))` 读 JSON（server-only）；纯过滤函数与读取分离，测试只测纯函数
- [ ] `jobs.test.ts`（纯函数 `filterJobs(jobs, f)`、`jobFacets(jobs)`）：

```ts
import { describe, expect, it } from "vitest";
import { filterJobs } from "./jobs";
import type { Job } from "./types";

const j = (o: Partial<Job>): Job => ({
  id: "x", title: { zh: "t", ja: "t" }, company: { zh: "c", ja: "c" }, industry: "it", jobType: "engineer",
  location: { zh: "东京", ja: "東京" }, salaryNote: null, tags: [], visaSupport: true, recommended: false,
  status: "open", updatedAt: "2026-11-01", description: { zh: "", ja: "" }, ...o,
});

describe("filterJobs", () => {
  const all = [j({ id: "a" }), j({ id: "b", industry: "mfg" }), j({ id: "c", status: "closed" })];
  it("默认只出 open", () => expect(filterJobs(all, {}).map((x) => x.id)).toEqual(["a", "b"]));
  it("按行业", () => expect(filterJobs(all, { industry: "mfg" }).map((x) => x.id)).toEqual(["b"]));
  it("未知筛选值不报错，返回空", () => expect(filterJobs(all, { industry: "zzz" })).toEqual([]));
  it("新的在前", () =>
    expect(filterJobs([j({ id: "old", updatedAt: "2026-01-01" }), j({ id: "new", updatedAt: "2026-11-01" })], {}).map((x) => x.id)).toEqual(["new", "old"]));
});
```

```ts
export type JobFilter = { industry?: string; jobType?: string; location?: string };
export function filterJobs(jobs: Job[], f: JobFilter): Job[] {
  return jobs
    .filter((x) => x.status === "open")
    .filter((x) => !f.industry || x.industry === f.industry)
    .filter((x) => !f.jobType || x.jobType === f.jobType)
    .filter((x) => !f.location || x.location.zh === f.location || x.location.ja === f.location)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
```

- [ ] `schedule.test.ts`（`currentStageIndex(stages, now)`）：

```ts
import { describe, expect, it } from "vitest";
import { currentStageIndex } from "./schedule";

const s = [
  { from: "2026-06", to: "2026-09" }, { from: "2026-10", to: "2027-02" }, { from: "2027-03", to: "2027-05" },
] as never;

describe("currentStageIndex", () => {
  it("落在区间内", () => expect(currentStageIndex(s, new Date("2026-11-29"))).toBe(1));
  it("早于第一段 → 0", () => expect(currentStageIndex(s, new Date("2025-01-01"))).toBe(0));
  it("晚于最后一段 → -1（整届已结束）", () => expect(currentStageIndex(s, new Date("2028-01-01"))).toBe(-1));
});
```

```ts
const ym = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
export function currentStageIndex(stages: { from: string; to: string }[], now: Date): number {
  const t = ym(now);
  if (stages.length && t < stages[0].from) return 0;
  return stages.findIndex((st) => st.from <= t && t <= st.to);
}
```

- [ ] `industries.ts`：`industryStats(industries, jobs, consultants)` 返回每个行业的岗位数和顾问数；测试计数正确，且顾问只统计 `published: true` 的
- [ ] `content/industries.json`：8 个行业（it、mfg、finance、trading、consumer、tourism、game_media、other），文案取自 I 版 mock
- [ ] `content/schedule/2028.json`：5 段，依次为 2026 夏实习、2026 秋冬早期选考、2027-03 说明会与正式投递、2027-06 面试选考、2027-10 内定式；`2029.json` 每段顺延一年。每段的 `note` 字段写「一般日程，各企业以官方为准」
- [ ] Commit `feat(content): 内容层与种子数据`

### Task 8：路由迁移到 `app/[lang]` + 全局样式

**Files:** Create `app/[lang]/layout.tsx`、`app/[lang]/not-found.tsx`、`lib/seo.ts`；Delete `app/layout.tsx`、`app/page.tsx`；Modify `app/globals.css`

- [ ] `app/[lang]/layout.tsx`：`generateStaticParams` 返回两种 locale；`if (!hasLocale(lang)) notFound()`；`<html lang={lang === "zh" ? "zh-CN" : "ja"}>`；Archivo 字体沿用；JSON-LD 改为 `Organization`（name：先手就职 SENTE CAREER，`parentOrganization`：知日教育集团，运营方：CCC株式会社）；外层渲染 `TopBar`、`SiteHeader`、`{children}`、`SiteFooter`
- [ ] `lib/seo.ts`：

```ts
import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { isIndexable, locales, type Locale } from "./i18n/config";
import { localizedPath } from "./i18n/paths";

export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries(
    locales.filter(isIndexable).map((l) => [l === "zh" ? "zh-CN" : "ja", localizedPath(l, path)]),
  );
  return {
    title, description,
    alternates: { canonical: localizedPath(lang, path), languages },
    robots: isIndexable(lang) ? undefined : { index: false, follow: true },
    openGraph: { title, description, url: `${SITE_URL}${localizedPath(lang, path)}`, locale: lang === "zh" ? "zh_CN" : "ja_JP", type: "website", siteName: "先手就职 SENTE CAREER" },
  };
}
```

- [ ] `globals.css`：
  - `@theme` 换成 spec 第 5 节的色板，键名：`--color-green: #0EE278`、`--color-green-deep: #0B6B3A`、`--color-forest: #072C1A`、`--color-forest-2: #0E3D25`、`--color-ink: #13221A`、`--color-muted: #4D5E54`、`--color-paper: #F2F6F3`、`--color-line: #DDE5E0`
  - 保留 `--color-canvas`
  - 加 `--font-serif-cjk`：中文为 "Songti SC", "Noto Serif SC", "Source Han Serif SC", serif；日文用 `:lang(ja)` 覆盖为 "Hiragino Mincho ProN", "Noto Serif JP", "Yu Mincho", serif
  - `--font-cjk` 在 `:lang(ja)` 下换成 "Hiragino Sans", "Noto Sans JP", "Yu Gothic", sans-serif
  - 加工具类 `.font-serif-cjk`
  - 删除 `--radius-card` 和 `--radius-panel`
  - `:focus-visible` 去掉圆角
- [ ] `app/sitemap.ts`：输出 `isIndexable` 语言下的全部静态路径，加上 open 的岗位详情和文章详情；`app/robots.ts` 不动，确认 sitemap 地址
- [ ] 删除 `app/page.tsx` 和 `app/layout.tsx` 后，`app/opengraph-image.tsx`、`icon.svg`、`favicon.ico` 留在根目录。如果 build 报「根目录缺少 layout」，就把它们移到 `app/[lang]/` 下
- [ ] `npm run build` 通过（此时首页可以先是空壳）；Commit `refactor: 路由迁移到 app/[lang]，换 I 版设计令牌`

### Task 9：站点外框组件

**Files:** Create `components/site/{top-bar,site-header,lang-switcher,mobile-menu,site-footer,section-title,button,empty-state}.tsx`

- [ ] `TopBar({ lang, dict })`（服务端组件）：深绿底，13px 字；左侧显示 `COMPANY.operator[lang]`，并在 `COMPANY.licenseNo` 有值时显示「有料職業紹介 許可番号 …」；右侧放「企业招聘入口 → /employers」和 `<LangSwitcher/>`
- [ ] `LangSwitcher`（`"use client"`）：用 `usePathname()` 加 `swapLocale` 生成两个 `<Link>`；当前语言加粗并带 `aria-current="true"`；文字分别是「中文」和「日本語」
- [ ] `SiteHeader({ lang, dict })`：
  - 左侧 `SenteLockup`
  - 6 个导航链接：找岗位、辅导课程、按行业找顾问、就活日程、市场洞察、企业招聘
  - 右侧「免费咨询」实心绿按钮 → `/contact`
  - `<lg` 时折叠成 `MobileMenu`（client 组件，用 `<button aria-expanded>` 展开全屏菜单，按 Esc 关闭）
- [ ] `SiteFooter`：深绿底，反白 lockup；运营主体、出品方、許可番号（有值才显示）、地址（有值才显示）；三列链接（求职者 / 企业 / 公司），公司列里有 disclosure、privacy、terms；最底部是 ©
- [ ] `SectionTitle({ eyebrow, title, action? })`：Archivo 13px、0.2em 字距的 eyebrow，加衬线标题，用 `.font-serif-cjk`
- [ ] `Button`：直角；`variant` 有 `green`（绿底墨字）/ `forest`（深绿底白字）/ `outline` / `outline-light`；用 `<Link>` 渲染，最小高度 48px
- [ ] `EmptyState({ title, body, cta })`：给岗位、顾问、文章为空时用
- [ ] 删除旧的 `nav.tsx`、`footer.tsx`、`button.tsx`、`section-head.tsx`
- [ ] Commit `feat(ui): 站点外框`

### Task 10：首页

**Files:** Create `components/home/*.tsx`、`app/[lang]/page.tsx`

按 spec 第 4 节的顺序组合。每个分区都是服务端组件，`props` 里传 `lang`、`dict` 和自己需要的数据。

- [ ] `HeroSearch`：
  - 深绿底，左右分栏
  - 左侧放 eyebrow、衬线 h1、副文案，下面是 `<form action={localizedPath(lang,"/jobs")} method="get">`，里面三个 `<label><select name=…>`（选项来自 `jobFacets` 加行业表）和一个提交按钮，再下面是热门标签
  - 右侧是顾问形象区：没有照片时用 `CheckerWave` 加落子作装饰，**不放「[顾问形象照]」字样**。只有存在 `recommended` 的岗位时，才叠一张岗位卡
- [ ] `LogoStrip`：数据来自 `content/partner-logos.json`；文件不存在或为空时，返回 `null`
- [ ] `ThreeWays`：三格，01 辅导课程 → `/programs`；02 顾问推荐岗位 → `/jobs`；03 企业邀约，带「二期开放」徽标 → `/contact`
- [ ] `IndustryGrid`：用 `industryStats` 的结果；数量为 0 时显示「顾问推荐」，不显示 0；最后一格是「还不确定方向 → /contact」
- [ ] `ScheduleTimeline`（`"use client"`）：在服务端把 2028 和 2029 两年的数据和 `currentStageIndex` 都算好再传进来；用两个 `<button aria-pressed>` 切换年份；当前所处阶段深绿底并带「现在」标；最后一段内定式用品牌绿底
- [ ] `ConsultantGrid`：已发布的顾问少于 3 人时返回 `null`
- [ ] `EmployerBand`：深绿底，左边是人材紹介说明，右边是二期人才库的文字说明，不放候选人卡片
- [ ] `InsightsList`：文章为 0 时返回 `null`
- [ ] `ClosingCta`：品牌绿底，两个按钮
- [ ] `app/[lang]/page.tsx`：`generateMetadata` 走 `pageMetadata`
- [ ] 本地 `npm run dev`，在 1440 和 375 宽度下对照 I 版 mock 看像素
- [ ] Commit `feat(home): I 版首页`

### Task 11：辅导课程页

**Files:** Create `components/programs/{tiers,compare-table,two-paths,moat,program-faq,program-process}.tsx`、`app/[lang]/programs/page.tsx`；Delete 旧的 `programs.tsx`、`two-paths.tsx`、`moat.tsx`、`process.tsx`、`faq.tsx`

- [ ] 文案全部改从 `dict.programs` 读，结构沿用旧组件：三档 tier、对照表、知日独家增值、两类客群、四大差异化、5 步流程、FAQ
- [ ] 视觉改成 I 版：直角、细线格，衬线标题
- [ ] 对照表外面包 `overflow-x-auto`，手机上横向滚动
- [ ] Commit `feat(programs): 辅导课程页`

### Task 12：岗位、顾问、日程、洞察页

**Files:** `app/[lang]/{jobs,jobs/[id],consultants,schedule,insights,insights/[slug]}/page.tsx`、`components/jobs/{job-card,job-filters}.tsx`

- [ ] `/jobs`：用 `searchParams`（需要 await）调 `filterJobs`；顶部放和首页同一套筛选 form；列表用 `JobCard`；空结果时用 `EmptyState`，按钮「请顾问推荐」→ `/contact`
- [ ] `/jobs/[id]`：`generateStaticParams` 生成全部 open 岗位；不存在时 `notFound()`；底部 CTA 是「请顾问推荐这个岗位」→ `/contact?job=<id>`
- [ ] `/consultants`：上面是行业格子，下面按行业分组列顾问；没有顾问时用 `EmptyState`
- [ ] `/schedule`：两届的完整时间线，每段说明顾问能帮什么，末尾链到 `/programs`
- [ ] `/insights`：列表；为空时用 `EmptyState`。`/insights/[slug]`：按段落渲染 `body`，`download` 有值时显示下载按钮
- [ ] Commit `feat: 岗位/顾问/日程/洞察页`

### Task 13：企业、关于、咨询、法定页面

**Files:** `app/[lang]/{employers,about,contact,disclosure,privacy,terms}/page.tsx`、`app/[lang]/not-found.tsx`

- [ ] `/employers`：服务说明、合作 4 步、四个服务点、收费方式说明、CTA → `/contact?type=employer`。「成功报酬制」等未确认属实的口径**不写**，收费一节改成「收费方式在咨询时说明」
- [ ] `/about`：品牌叙事迁自 positioning 和 why；会社概要表只渲染有值的行：公司名称、服务品牌、出品，再加上 `COMPANY` 里有值的字段
- [ ] `/contact`：
  - 有微信或 LINE 二维码时，用 `next/image` 显示，并显示账号
  - 都没有时，显示「咨询渠道开通中」说明。这本身就是上线阻塞项
  - 页面不放表单（spec 一期 A）
  - 有 `?job=` 时，提示「咨询时请告诉顾问岗位编号 xxx」
- [ ] `/disclosure`：标题用「職業紹介事業に関する情報提供」。`COMPANY.disclosure` 有值时渲染手数料、返戻金和每年的就職者数、無期雇用、6 个月内离职表；没有值时显示「准备中」并计入阻塞
- [ ] `/privacy`、`/terms`：按日本个人情报保护法写一期适用的草案（只涉及咨询信息），页首加「草案，待法务确认」。这句是给内部看的，上线前删掉，同时登记进上线检查
- [ ] `not-found`：双语，带回首页链接
- [ ] Commit `feat: 企业/关于/咨询/法定页面`

### Task 14：清理与 SEO 收尾

- [ ] 删除首页遗留的旧组件：hero、positioning、proof、toolkit、interstitial、why、contact。`brand.tsx`、`reveal.tsx` 保留
- [ ] `lib/site.ts`：`SITE_DESC` 改为双语对象；`SITE_URL` 保持现值（域名待定）
- [ ] `app/opengraph-image.tsx` 改成 I 版深绿配色
- [ ] `grep -rn "\[待\|\[顾问\|\[企业\|\[0" app components dictionaries`，结果必须为空
- [ ] `npm run typecheck && npm test && npm run build` 全部通过
- [ ] Commit `chore: 清理旧组件与 SEO 收尾`

### Task 15：验收

- [ ] `npm run dev` 用 preview 打开，`/zh` 和 `/ja` 的首页及每个内页，都在 1440 和 375 宽度下截图核对
- [ ] 点遍站内链接，不能有 404；语言切换停在同一页
- [ ] 键盘 Tab 走一遍首页，焦点可见，移动菜单可以用 Esc 关闭
- [ ] Lighthouse 手机模式：`npm run build && npm start` 后，测 `/zh`、`/zh/programs`、`/zh/jobs` 三页，四项目标 95 / 95 / 95 / 90；改版前对线上 `sente-career.vercel.app` 测一次作基线
- [ ] 推分支，开 PR，拿 Vercel 预览地址，对预览再测一次 Lighthouse
- [ ] 跑 `launch-check`：有阻塞项就**不合并**，汇报时写「未合并」并列出阻塞项；没有阻塞就按常设规则合并上线

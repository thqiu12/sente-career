import "server-only";
import fs from "node:fs";
import path from "node:path";
import { currentStageIndex } from "./query";
import type { Consultant, Industry, Insight, Job, L10n, PartnerLogo, ScheduleYear } from "./types";

/*
  一期：从仓库 content/ 目录读 JSON。
  二期：把这个文件换成接数据库，页面组件不用改。
*/
const root = path.join(process.cwd(), "content");

function readJson<T>(rel: string): T | null {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

function readDir<T>(rel: string): T[] {
  const dir = path.join(root, rel);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as T);
}

export const loadJobs = () => readDir<Job>("jobs");
export const loadJob = (id: string) => loadJobs().find((j) => j.id === id) ?? null;

export const loadConsultants = () => readDir<Consultant>("consultants").filter((c) => c.published);

export const loadIndustries = () => readJson<Industry[]>("industries.json") ?? [];

export type JobType = { key: string; name: L10n };
export const loadJobTypes = () => readJson<JobType[]>("job-types.json") ?? [];

/** 地区下拉：常用城市 + 在招岗位里出现的其他地区。 */
export function loadLocations(jobs: Job[]): L10n[] {
  const base = readJson<L10n[]>("locations.json") ?? [];
  const seen = new Set(base.map((l) => l.zh));
  for (const j of jobs) {
    if (j.status === "open" && !seen.has(j.location.zh)) {
      seen.add(j.location.zh);
      base.push(j.location);
    }
  }
  return base;
}

export const SCHEDULE_YEARS = [2028, 2029] as const;
export const loadSchedule = (gradYear: number) =>
  readJson<ScheduleYear>(`schedule/${gradYear}.json`);

/** 各届日程 + 当前所处阶段（用到当天日期，页面需设 revalidate）。 */
export function loadScheduleViews(now: Date) {
  return SCHEDULE_YEARS.map((y) => loadSchedule(y))
    .filter((s): s is ScheduleYear => s !== null)
    .map((s) => ({ ...s, current: currentStageIndex(s.stages, now) }))
    // 整届已结束的不再展示
    .filter((s) => s.current !== -1);
}

export const loadInsights = (lang: "zh" | "ja") =>
  readDir<Insight>("insights")
    .filter((i) => i.lang === lang)
    .sort((a, b) => b.date.localeCompare(a.date));
export const loadInsight = (lang: "zh" | "ja", slug: string) =>
  loadInsights(lang).find((i) => i.slug === slug) ?? null;

/** 学员内定企业 logo：需企业授权才能放，文件不存在就不显示该条。 */
export const loadPartnerLogos = () => readJson<PartnerLogo[]>("partner-logos.json") ?? [];

import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Consultant, Industry, Insight, Job, PartnerLogo, ScheduleYear } from "./types";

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

export const SCHEDULE_YEARS = [2028, 2029] as const;
export const loadSchedule = (gradYear: number) =>
  readJson<ScheduleYear>(`schedule/${gradYear}.json`);

export const loadInsights = (lang: "zh" | "ja") =>
  readDir<Insight>("insights")
    .filter((i) => i.lang === lang)
    .sort((a, b) => b.date.localeCompare(a.date));
export const loadInsight = (lang: "zh" | "ja", slug: string) =>
  loadInsights(lang).find((i) => i.slug === slug) ?? null;

/** 学员内定企业 logo：需企业授权才能放，文件不存在就不显示该条。 */
export const loadPartnerLogos = () => readJson<PartnerLogo[]>("partner-logos.json") ?? [];

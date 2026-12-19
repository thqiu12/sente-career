import { describe, expect, it } from "vitest";
import { currentStageIndex, filterJobs, industryStats, jobFacets } from "./query";
import type { Consultant, Industry, Job } from "./types";

const j = (o: Partial<Job>): Job => ({
  id: "x",
  title: { zh: "t", ja: "t" },
  company: { zh: "c", ja: "c" },
  industry: "it",
  jobType: "engineer",
  location: { zh: "东京", ja: "東京" },
  salaryNote: null,
  tags: [],
  visaSupport: true,
  recommended: false,
  status: "open",
  updatedAt: "2026-11-01",
  description: { zh: "", ja: "" },
  ...o,
});

describe("filterJobs", () => {
  const all = [j({ id: "a" }), j({ id: "b", industry: "mfg" }), j({ id: "c", status: "closed" })];
  it("默认只出 open", () => expect(filterJobs(all, {}).map((x) => x.id)).toEqual(["a", "b"]));
  it("按行业", () => expect(filterJobs(all, { industry: "mfg" }).map((x) => x.id)).toEqual(["b"]));
  it("未知筛选值不报错，返回空", () => expect(filterJobs(all, { industry: "zzz" })).toEqual([]));
  it("按地区，中日文都能匹配", () => {
    expect(filterJobs(all, { location: "東京" })).toHaveLength(2);
    expect(filterJobs(all, { location: "大阪" })).toHaveLength(0);
  });
  it("新的在前", () =>
    expect(
      filterJobs([j({ id: "old", updatedAt: "2026-01-01" }), j({ id: "new", updatedAt: "2026-11-01" })], {}).map(
        (x) => x.id,
      ),
    ).toEqual(["new", "old"]));
});

describe("jobFacets", () => {
  it("只从 open 岗位里取，去重", () => {
    const f = jobFacets([
      j({ jobType: "sales" }),
      j({ jobType: "sales" }),
      j({ jobType: "engineer", location: { zh: "大阪", ja: "大阪" } }),
      j({ jobType: "closed-only", status: "closed" }),
    ]);
    expect(f.jobTypes.sort()).toEqual(["engineer", "sales"]);
    expect(f.locations.map((l) => l.zh).sort()).toEqual(["东京", "大阪"]);
  });
});

describe("industryStats", () => {
  const inds: Industry[] = [
    { key: "it", name: { zh: "IT", ja: "IT" }, roles: { zh: "", ja: "" }, icon: "x" },
    { key: "mfg", name: { zh: "制造", ja: "製造" }, roles: { zh: "", ja: "" }, icon: "x" },
  ];
  const c = (industry: string, published: boolean): Consultant => ({
    id: industry + published,
    name: { zh: "", ja: "" },
    industry,
    title: { zh: "", ja: "" },
    bio: { zh: "", ja: "" },
    photo: null,
    published,
  });
  it("岗位只数 open，顾问只数已发布", () => {
    const s = industryStats(inds, [j({}), j({ status: "closed" })], [c("it", true), c("it", false)]);
    expect(s).toEqual([
      { industry: inds[0], jobs: 1, consultants: 1 },
      { industry: inds[1], jobs: 0, consultants: 0 },
    ]);
  });
});

describe("currentStageIndex", () => {
  const s = [
    { from: "2026-06", to: "2026-09" },
    { from: "2026-10", to: "2027-02" },
    { from: "2027-03", to: "2027-05" },
  ];
  it("落在区间内", () => expect(currentStageIndex(s, new Date("2026-11-29"))).toBe(1));
  it("区间边界月份算在内", () => expect(currentStageIndex(s, new Date("2027-02-15"))).toBe(1));
  it("早于第一段 → 0", () => expect(currentStageIndex(s, new Date("2025-01-01"))).toBe(0));
  it("晚于最后一段 → -1（整届已结束）", () => expect(currentStageIndex(s, new Date("2028-01-01"))).toBe(-1));
  it("空数组 → -1", () => expect(currentStageIndex([], new Date())).toBe(-1));
});

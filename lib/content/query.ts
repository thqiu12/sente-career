import type { Consultant, Industry, Job, L10n } from "./types";

export type JobFilter = { industry?: string; jobType?: string; location?: string };

export function filterJobs(jobs: Job[], f: JobFilter): Job[] {
  return jobs
    .filter((x) => x.status === "open")
    .filter((x) => !f.industry || x.industry === f.industry)
    .filter((x) => !f.jobType || x.jobType === f.jobType)
    .filter((x) => !f.location || x.location.zh === f.location || x.location.ja === f.location)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** 筛选下拉框的选项：只取在招岗位里实际出现过的值。 */
export function jobFacets(jobs: Job[]): { jobTypes: string[]; locations: L10n[] } {
  const open = jobs.filter((x) => x.status === "open");
  const jobTypes = [...new Set(open.map((x) => x.jobType))];
  const seen = new Set<string>();
  const locations: L10n[] = [];
  for (const x of open) {
    if (seen.has(x.location.zh)) continue;
    seen.add(x.location.zh);
    locations.push(x.location);
  }
  return { jobTypes, locations };
}

export type IndustryStat = { industry: Industry; jobs: number; consultants: number };

export function industryStats(
  industries: Industry[],
  jobs: Job[],
  consultants: Consultant[],
): IndustryStat[] {
  return industries.map((industry) => ({
    industry,
    jobs: jobs.filter((x) => x.status === "open" && x.industry === industry.key).length,
    consultants: consultants.filter((c) => c.published && c.industry === industry.key).length,
  }));
}

const ym = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

/** 当前处于第几个阶段。早于第一段视为第 0 段；整届已结束返回 -1。 */
export function currentStageIndex(stages: { from: string; to: string }[], now: Date): number {
  if (stages.length === 0) return -1;
  const t = ym(now);
  if (t < stages[0].from) return 0;
  return stages.findIndex((st) => st.from <= t && t <= st.to);
}

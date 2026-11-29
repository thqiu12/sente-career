/** 二期这些类型直接对应数据库表；一期由 content/ 下的 JSON 提供。 */
export type L10n = { zh: string; ja: string };

export type Job = {
  id: string;
  title: L10n;
  /** 可匿名，如「某大手商社」 */
  company: L10n;
  industry: string;
  jobType: string;
  location: L10n;
  salaryNote: L10n | null;
  tags: L10n[];
  visaSupport: boolean;
  /** 顾问推荐位：首页首屏只叠这类岗位 */
  recommended: boolean;
  status: "open" | "closed";
  updatedAt: string; // YYYY-MM-DD
  description: L10n;
};

export type Consultant = {
  id: string;
  name: L10n;
  industry: string;
  title: L10n;
  bio: L10n;
  photo: string | null;
  published: boolean;
};

export type Industry = {
  key: string;
  name: L10n;
  roles: L10n;
  icon: string;
};

export type Stage = {
  from: string; // YYYY-MM
  to: string; // YYYY-MM
  label: L10n; // 时间标签，如「2026 夏」
  title: L10n;
  note: L10n;
  help: L10n; // 这一阶段顾问能帮什么
};

export type ScheduleYear = { gradYear: number; stages: Stage[] };

export type Insight = {
  slug: string;
  lang: "zh" | "ja";
  kind: "report" | "guide" | "hr";
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  body: string[];
  download?: string;
};

export type PartnerLogo = { name: string; src: string };

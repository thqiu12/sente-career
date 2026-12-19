import type { Dictionary } from "@/lib/i18n/dictionaries";

/** 主导航的顺序与路径（页头、手机菜单共用）。 */
export const navItems = (d: Dictionary) => [
  { href: "/jobs", label: d.nav.jobs },
  { href: "/programs", label: d.nav.programs },
  { href: "/consultants", label: d.nav.consultants },
  { href: "/schedule", label: d.nav.schedule },
  { href: "/insights", label: d.nav.insights },
  { href: "/employers", label: d.nav.employers },
];

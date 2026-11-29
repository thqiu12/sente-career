/** 把 "岗位 {n}" 里的 {key} 换成值；没提供的占位保持原样，方便发现漏传。 */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

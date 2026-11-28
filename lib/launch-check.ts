import type { Company } from "./company";

/** 上线前必须由运营方提供的信息。返回缺失项；为空才可以合并上线。 */
export function launchBlockers(c: Company): string[] {
  const out: string[] = [];
  if (!c.licenseNo) out.push("有料職業紹介 許可番号");
  if (!c.wechatQr && !c.lineQr) out.push("微信或 LINE 二维码");
  if (!c.disclosure || c.disclosure.placements.length === 0)
    out.push("職業紹介事業 情報提供数据");
  if (!c.legalReviewed) out.push("隐私政策与利用规约的法务确认");
  return out;
}

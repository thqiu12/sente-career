import type { Company } from "./company";

/** 上线前必须补齐或确认的事项。返回缺失项；为空才可以合并上线。 */
export function launchBlockers(c: Company, today = new Date()): string[] {
  const out: string[] = [];
  if (!c.licenseNo) out.push("有料職業紹介 許可番号");
  else if (c.licenseUntil && today.toISOString().slice(0, 10) > c.licenseUntil)
    out.push("有料職業紹介 許可已过有效期");
  if (c.hakenNo && c.hakenUntil && today.toISOString().slice(0, 10) > c.hakenUntil)
    out.push("労働者派遣 許可已过有效期");
  if (!c.wechatQr && !c.lineQr) out.push("微信或 LINE 二维码");
  if (!c.legalReviewed) out.push("隐私政策与利用规约的法务确认");
  if (!c.courseFeeSeparated) out.push("付费课程与职业介绍分开的确认（职业安定法第32条の3）");
  return out;
}

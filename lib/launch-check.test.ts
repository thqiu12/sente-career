import { describe, expect, it } from "vitest";
import { launchBlockers } from "./launch-check";
import { COMPANY, type Company } from "./company";

const now = new Date("2026-11-30");
const base: Company = {
  ...COMPANY,
  licenseNo: "13-ユ-000000",
  licenseUntil: "2029-09-30",
  hakenUntil: "2099-12-31",
  wechatQr: "/wechat-qr.png",
  lineQr: null,
  legalReviewed: true,
  courseFeeSeparated: true,
};
const run = (o: Partial<Company>, at = now) => launchBlockers({ ...base, ...o }, at);

describe("launchBlockers", () => {
  it("齐全时为空", () => expect(run({})).toEqual([]));
  it("缺許可番号", () => expect(run({ licenseNo: null })).toContain("有料職業紹介 許可番号"));
  it("有效期最后一天仍有效", () => expect(run({}, new Date("2029-09-30T12:00:00Z"))).toEqual([]));
  it("过期后阻塞", () =>
    expect(run({}, new Date("2029-10-01T12:00:00Z"))).toContain("有料職業紹介 許可已过有效期"));
  it("派遣许可过期也阻塞；没有派遣许可不阻塞", () => {
    expect(run({ hakenUntil: "2026-01-01" })).toEqual(["労働者派遣 許可已过有效期"]);
    expect(run({ hakenNo: null, hakenUntil: null })).toEqual([]);
  });
  it("没有任何咨询渠道", () => expect(run({ wechatQr: null })).toContain("微信或 LINE 二维码"));
  it("只有 LINE 也算有渠道", () => expect(run({ wechatQr: null, lineQr: "/line.png" })).toEqual([]));
  it("法务未确认", () =>
    expect(run({ legalReviewed: false })).toContain("隐私政策与利用规约的法务确认"));
  it("课程与职业介绍未确认分开", () => expect(run({ courseFeeSeparated: false })).toHaveLength(1));
  it("没有手数料/返戻金说明不阻塞（法定填报处是人材サービス総合サイト）", () =>
    expect(run({ disclosure: null })).toEqual([]));
});

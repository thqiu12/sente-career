import { describe, expect, it } from "vitest";
import { launchBlockers } from "./launch-check";
import type { Company } from "./company";

const base: Company = {
  operator: { zh: "CCC株式会社", ja: "CCC株式会社" },
  parentBrand: { zh: "知日教育集团", ja: "知日教育グループ" },
  licenseNo: "13-ユ-000000",
  address: null,
  representative: null,
  founded: null,
  wechatId: null,
  wechatQr: "/wechat-qr.png",
  lineId: null,
  lineQr: null,
  disclosure: {
    feeNote: { zh: "x", ja: "x" },
    refundNote: { zh: "x", ja: "x" },
    placements: [{ fiscalYear: "2025", total: 1, indefinite: 1, leftWithin6m: 0 }],
  },
  legalReviewed: true,
};

describe("launchBlockers", () => {
  it("齐全时为空", () => expect(launchBlockers(base)).toEqual([]));
  it("缺許可番号", () =>
    expect(launchBlockers({ ...base, licenseNo: null })).toContain("有料職業紹介 許可番号"));
  it("没有任何咨询渠道", () =>
    expect(launchBlockers({ ...base, wechatQr: null })).toContain("微信或 LINE 二维码"));
  it("只有 LINE 也算有渠道", () =>
    expect(launchBlockers({ ...base, wechatQr: null, lineQr: "/line.png" })).toEqual([]));
  it("缺法定公开数据", () =>
    expect(launchBlockers({ ...base, disclosure: null })).toContain("職業紹介事業 情報提供数据"));
  it("法务未确认", () =>
    expect(launchBlockers({ ...base, legalReviewed: false })).toContain("隐私政策与利用规约的法务确认"));
  it("公开数据没有年度行也算缺", () =>
    expect(
      launchBlockers({ ...base, disclosure: { ...base.disclosure!, placements: [] } }),
    ).toContain("職業紹介事業 情報提供数据"));
});

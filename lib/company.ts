import type { L10n } from "./content/types";

export type Disclosure = {
  feeNote: L10n;
  refundNote: L10n;
  placements: {
    fiscalYear: string;
    total: number;
    indefinite: number;
    leftWithin6m: number;
  }[];
};

export type Company = {
  operator: L10n;
  parentBrand: L10n;
  licenseNo: string | null;
  address: L10n | null;
  representative: L10n | null;
  founded: string | null;
  wechatId: string | null;
  wechatQr: string | null;
  lineId: string | null;
  lineQr: string | null;
  disclosure: Disclosure | null;
  /** 隐私政策与利用规约经法务确认后改为 true（页面上的「草案」提示随之消失）。 */
  legalReviewed: boolean;
};

/**
 * 运营主体信息。null = 用户尚未提供：页面不渲染该项，并计入上线阻塞
 * （见 lib/launch-check.ts）。
 */
export const COMPANY: Company = {
  operator: { zh: "CCC株式会社", ja: "CCC株式会社" },
  parentBrand: { zh: "知日教育集团", ja: "知日教育グループ" },
  licenseNo: null, // 有料職業紹介 許可番号
  address: null,
  representative: null,
  founded: null,
  wechatId: null,
  wechatQr: null, // /public 下的路径，如 "/wechat-qr.png"
  lineId: null,
  lineQr: null,
  disclosure: null,
  legalReviewed: false,
};

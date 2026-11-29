import type { L10n } from "./content/types";

/**
 * 手数料表与返戻金制度（可选）。就職者数等实绩的法定填报处是厚労省「人材サービス総合サイト」，
 * 不要求放在自家网站，这里不重复登载。
 */
export type Disclosure = { feeNote: L10n; refundNote: L10n };

export type Company = {
  operator: L10n;
  parentBrand: L10n;
  licenseNo: string | null;
  /** 許可年月日 / 有効期間満了日（YYYY-MM-DD） */
  licenseFrom: string | null;
  licenseUntil: string | null;
  /** 労働者派遣事業 許可番号与有効期間（取自労働者派遣事業許可証）。企业页有派遣服务介绍。 */
  hakenNo: string | null;
  hakenFrom: string | null;
  hakenUntil: string | null;
  /** 取扱職種の範囲等 */
  licenseScope: L10n | null;
  /**
   * 国外にわたる職業紹介（求职者在国外、求人企业在日本）是否已届出相手先国。
   * 用户打算给还在中国的学生介绍工作（2026-11-30），但现行许可是「国内」：
   * 届出完成前为 false，岗位页与咨询页显示对象说明；完成后改 true，并同步更新 licenseScope。
   */
  overseasPlacementFiled: boolean;
  /** 两张許可証共同的「事業所の所在地」，与公司所在地不同 */
  office: L10n | null;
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
  /**
   * 付费课程与职业介绍已确认分开。L1–L3 由 CCC 收费（2026-11-30 用户确认），与許可持有人是同一家公司。职业安定法第32条の3：有料職業紹介事業者原则上不得
   * 以任何名义就职业介绍向求职者收费；「内部推荐岗位」已从课程权益删除，「长期实习匹配」待社労士 / 労働局确认。
   */
  courseFeeSeparated: boolean;
};

/**
 * 运营主体信息。null = 用户尚未提供：页面不渲染该项，并计入上线阻塞
 * （见 lib/launch-check.ts）。
 */
export const COMPANY: Company = {
  operator: { zh: "CCC株式会社", ja: "CCC株式会社" },
  parentBrand: { zh: "知日教育集团", ja: "知日教育グループ" },
  // 以下取自「有料職業紹介事業許可証」（令和8年10月1日付）。地址按许可证原文，两种语言不译。
  licenseNo: "13-ユ-320024",
  licenseFrom: "2026-10-01",
  licenseUntil: "2029-09-30",
  hakenNo: "派13-318864",
  hakenFrom: "2026-10-01",
  hakenUntil: "2029-09-30",
  licenseScope: { zh: "全职种 · 日本国内", ja: "全職種・国内" },
  overseasPlacementFiled: false,
  address: {
    zh: "東京都新宿区高田馬場一丁目34番8号 大輝ビル2階",
    ja: "東京都新宿区高田馬場一丁目34番8号 大輝ビル2階",
  },
  office: {
    zh: "東京都豊島区高田3丁目36-4 サンライズビル地下1階",
    ja: "東京都豊島区高田3丁目36-4 サンライズビル地下1階",
  },
  representative: null,
  founded: null,
  wechatId: null,
  wechatQr: null, // /public 下的路径，如 "/wechat-qr.png"
  lineId: null,
  lineQr: null,
  disclosure: null,
  legalReviewed: false,
  courseFeeSeparated: false,
};

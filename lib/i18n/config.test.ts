import { describe, expect, it } from "vitest";
import { hasLocale, negotiateLocale } from "./config";

describe("hasLocale", () => {
  it("只认 zh / ja", () => {
    expect(hasLocale("zh")).toBe(true);
    expect(hasLocale("ja")).toBe(true);
    expect(hasLocale("en")).toBe(false);
    expect(hasLocale("zh-CN")).toBe(false);
  });
});

describe("negotiateLocale", () => {
  it("没有头 → 默认 zh", () => expect(negotiateLocale(null)).toBe("zh"));
  it("日文浏览器 → ja", () => expect(negotiateLocale("ja-JP,ja;q=0.9,en;q=0.8")).toBe("ja"));
  it("中文浏览器 → zh", () => expect(negotiateLocale("zh-CN,zh;q=0.9")).toBe("zh"));
  it("繁体也归 zh", () => expect(negotiateLocale("zh-TW")).toBe("zh"));
  it("按 q 值排序", () => expect(negotiateLocale("en;q=1,ja;q=0.5,zh;q=0.8")).toBe("zh"));
  it("都不支持 → zh", () => expect(negotiateLocale("en-US,fr;q=0.5")).toBe("zh"));
});

import { describe, expect, it } from "vitest";
import { localizedPath, swapLocale, stripLocale } from "./paths";

describe("paths", () => {
  it("localizedPath 拼前缀", () => {
    expect(localizedPath("zh", "/")).toBe("/zh");
    expect(localizedPath("ja", "/jobs")).toBe("/ja/jobs");
    expect(localizedPath("ja", "jobs?x=1")).toBe("/ja/jobs?x=1");
  });
  it("stripLocale 去前缀", () => {
    expect(stripLocale("/zh/jobs/a1")).toBe("/jobs/a1");
    expect(stripLocale("/ja")).toBe("/");
    expect(stripLocale("/jobs")).toBe("/jobs");
  });
  it("swapLocale 停在同一页", () => {
    expect(swapLocale("/zh/jobs/a1", "ja")).toBe("/ja/jobs/a1");
    expect(swapLocale("/ja", "zh")).toBe("/zh");
  });
});

import { describe, expect, it } from "vitest";
import { fmt } from "./format";

describe("fmt", () => {
  it("替换占位", () => expect(fmt("岗位 {n}", { n: 3 })).toBe("岗位 3"));
  it("多个占位", () => expect(fmt("{year} 卒 · {n}", { year: 2028, n: 1 })).toBe("2028 卒 · 1"));
  it("没给的保持原样", () => expect(fmt("{a}{b}", { a: "x" })).toBe("x{b}"));
});

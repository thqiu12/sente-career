import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SENTE CAREER · 先手就职";

// 只用拉丁字：ImageResponse 没有内置 CJK 字体，中文会变成豆腐块。
// 中日文由页面的 title / description 承担。
export default function OpengraphImage() {
  const cell = 56;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#072c1a",
          color: "#ffffff",
          padding: 80,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* 右侧：VI 的下行台阶纹样（简化） */}
        <div style={{ position: "absolute", right: 60, top: 70, display: "flex", flexDirection: "column", gap: cell }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{ width: 340, height: cell, marginLeft: i * 60, background: "#0ee278", borderRadius: "0 28px 28px 0" }}
            />
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 6, color: "#0ee278" }}>
          JOBS × SPECIALIST CONSULTANTS
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 900, letterSpacing: -4, lineHeight: 1 }}>SENTE</div>
          <div style={{ fontSize: 128, fontWeight: 900, letterSpacing: -4, lineHeight: 1, color: "#0ee278" }}>
            CAREER
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "#bfd3c7" }}>
          Career support & recruitment in Japan · CCC Inc.
        </div>
      </div>
    ),
    { ...size },
  );
}

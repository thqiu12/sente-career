import { ImageResponse } from "next/og";
import { MARK_BAND, MARK_STONE, WORDMARK } from "@/components/brand-paths";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SENTE CAREER · 先手就职";

// 绿底反白（VI 手册）：字标已转曲，不依赖字体。
// 标志放在正中的 630 方形以内，微信等裁成方形缩略图时也完整。
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0ee278",
        }}
      >
        <svg width="570" height="185" viewBox="0 0 188.1 61.1" fill="#ffffff">
          <path d={MARK_BAND} />
          <circle cx={MARK_STONE.cx} cy={MARK_STONE.cy} r={MARK_STONE.r} />
          <path d={WORDMARK} />
        </svg>
      </div>
    ),
    { ...size },
  );
}

import type { CSSProperties } from "react";
import { MARK_BAND, MARK_STONE, WAVE_TILE, WORDMARK } from "./brand-paths";

/* ------------------------------------------------------------------ */
/*  SENTE 标志与完整标志：形状、间距、字标全部取自 VI 手册矢量。        */
/* ------------------------------------------------------------------ */
export function SenteMark({
  className,
  color = "var(--color-green)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 88.13 61.1"
      className={className}
      role="img"
      aria-label="先手就职 SENTE"
      fill={color}
    >
      <path d={MARK_BAND} />
      <circle {...MARK_STONE} />
    </svg>
  );
}

/* 完整标志：图形 + SENTE / CAREER / 先手就職（字标已转曲，颜色随 tone） */
export function SenteLockup({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "paper";
}) {
  return (
    <svg
      viewBox="0 0 188.1 61.1"
      className={`${className ?? "h-9 w-auto"} ${tone === "ink" ? "text-ink" : "text-white"}`}
      role="img"
      aria-label="SENTE CAREER 先手就職"
    >
      <g fill="var(--color-green)">
        <path d={MARK_BAND} />
        <circle {...MARK_STONE} />
      </g>
      <path d={WORDMARK} fill="currentColor" />
    </svg>
  );
}

/* 落子 - a single placed go stone */
export function Stone({
  className,
  variant = "green",
  style,
}: {
  className?: string;
  variant?: "green" | "white" | "black";
  style?: CSSProperties;
}) {
  const bg =
    variant === "green"
      ? "radial-gradient(circle at 34% 28%, #4dff9e, var(--color-green) 62%, #0f9b53)"
      : variant === "white"
        ? "radial-gradient(circle at 34% 28%, #ffffff, #d7d2c4)"
        : "radial-gradient(circle at 34% 28%, #3a3b42, #0b0c0f)";
  return (
    <span
      className={`block rounded-full ${className ?? ""}`}
      style={{ background: bg, ...style }}
      aria-hidden
    />
  );
}

/* ------------------------------------------------------------------ */
/*  CheckerWave：VI 手册的波纹图案，往右上走。单格用手册原始矢量。      */
/* ------------------------------------------------------------------ */
export function CheckerWave({
  className,
  color = "var(--color-green)",
  lanes = 5,
  style,
}: {
  className?: string;
  color?: string;
  lanes?: number;
  style?: CSSProperties;
}) {
  const cols = 2;
  const rows = lanes + 2;
  const w = 204.21;
  const pitch = 101.95;
  const tiles: [number, number][] = [];
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) if (c + r > 0) tiles.push([c, r]); // 左上角空一格，和手册封面一样成台阶
  return (
    <svg
      viewBox={`0 0 ${cols * w} ${(rows * pitch + 1.9).toFixed(1)}`}
      className={className}
      style={style}
      fill={color}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      {tiles.map(([c, r]) => (
        <path key={`${c}-${r}`} d={WAVE_TILE} transform={`translate(${c * w} ${(r * pitch).toFixed(2)})`} />
      ))}
    </svg>
  );
}
